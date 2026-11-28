"""Draft-only integration checks; run with python3 and draft Supabase env vars."""
import os
import secrets
import unittest

import requests


class CardPlannerAccessTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.base = 'http://127.0.0.1:8001'
        cls.admin = {'apikey': os.environ['SUPABASE_SERVICE_ROLE_KEY'],
                     'Authorization': 'Bearer ' + os.environ['SUPABASE_SERVICE_ROLE_KEY']}
        cls.anon = {'apikey': os.environ['SUPABASE_PUBLISHABLE_KEY']}
        cls.users = []
        password = secrets.token_urlsafe(24)
        try:
            for _ in range(2):
                email = f'card-rls-{secrets.token_hex(12)}@example.com'
                response = requests.post(cls.base + '/auth/v1/admin/users', headers=cls.admin,
                                         json={'email': email, 'password': password, 'email_confirm': True})
                response.raise_for_status()
                cls.users.append(response.json()['id'])
                if len(cls.users) == 1:
                    response = requests.post(cls.base + '/auth/v1/token?grant_type=password',
                                             headers=cls.anon, json={'email': email, 'password': password})
                    response.raise_for_status()
                    cls.owner = {**cls.anon, 'Authorization': 'Bearer ' + response.json()['access_token']}
            for user in cls.users:
                response = requests.post(cls.base + '/rest/v1/card_planner_state', headers=cls.admin,
                                         json={'user_id': user, 'data': {'test': True}})
                response.raise_for_status()
        except Exception:
            cls.tearDownClass()
            raise

    @classmethod
    def tearDownClass(cls):
        for user in cls.users:
            response = requests.delete(cls.base + '/auth/v1/admin/users/' + user, headers=cls.admin)
            response.raise_for_status()
            response = requests.get(cls.base + '/rest/v1/card_planner_state', headers=cls.admin,
                                    params={'user_id': 'eq.' + user})
            assert response.json() == [], 'Cascade must remove the test planner row'

    def test_owner_read_and_default_schema_version(self):
        response = requests.get(self.base + '/rest/v1/card_planner_state', headers=self.owner)
        self.assertEqual(response.status_code, 200)
        self.assertEqual([row['user_id'] for row in response.json()], [self.users[0]])
        self.assertEqual(response.json()[0]['schema_version'], 8)

    def test_owner_can_update(self):
        response = requests.patch(self.base + '/rest/v1/card_planner_state',
                                  headers={**self.owner, 'Prefer': 'return=representation'},
                                  params={'user_id': 'eq.' + self.users[0]}, json={'data': {'owner_update': True}})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()[0]['data'], {'owner_update': True})

    def test_foreign_rows_cannot_be_read_updated_or_deleted(self):
        params = {'user_id': 'eq.' + self.users[1]}
        for method in ('get', 'patch', 'delete'):
            kwargs = {'json': {'data': {'bad': True}}} if method == 'patch' else {}
            response = getattr(requests, method)(self.base + '/rest/v1/card_planner_state',
                                                headers={**self.owner, 'Prefer': 'return=representation'},
                                                params=params, **kwargs)
            self.assertEqual(response.status_code, 200)
            self.assertEqual(response.json(), [])

    def test_foreign_insert_refused(self):
        response = requests.post(self.base + '/rest/v1/card_planner_state', headers=self.owner,
                                 json={'user_id': self.users[1], 'data': {}})
        self.assertEqual(response.status_code, 403)

    def test_anon_has_no_read_or_insert_access(self):
        for method in ('get', 'post'):
            kwargs = {'json': {'user_id': self.users[0], 'data': {}}} if method == 'post' else {}
            response = getattr(requests, method)(self.base + '/rest/v1/card_planner_state',
                                                headers=self.anon, **kwargs)
            self.assertEqual(response.status_code, 401)

    def test_state_below_500000_bytes(self):
        response = requests.patch(self.base + '/rest/v1/card_planner_state', headers=self.owner,
                                  params={'user_id': 'eq.' + self.users[0]},
                                  json={'data': {'oversize': 'x' * 500000}})
        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json()['code'], '23514')


if __name__ == '__main__':
    unittest.main()