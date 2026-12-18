# 18 Dec (.9): synthetic card statements for tests/dec18c_tests.js. Made-up people, numbers and passwords only.
# python3 tools/make_test_statements.py  ->  tests/fixtures/hdfc_stmt.pdf (AES-256, password SYNT0101), icici_stmt.pdf (AES-128, ICIC0202),
# hsbc_stmt.pdf (18 Dec .12: AES-256, date of birth 15/08/1990 as DDMMYY + the card's last 6 digits 246813 = 150890246813)
import io, os
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from pypdf import PdfReader, PdfWriter
OUT = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures')

def pdf(lines):
    b = io.BytesIO(); c = canvas.Canvas(b, pagesize=A4); y = 800
    for row in lines:
        if row == 'PAGE':
            c.showPage(); y = 800; continue
        size = 9
        for x, t in row:
            if t.startswith('#'): c.setFont('Helvetica-Bold', 11); t = t[1:]
            else: c.setFont('Helvetica', size)
            c.drawString(x, y, t)
        y -= 16
    c.save(); return b.getvalue()

def lock(raw, pw, algo, name):
    r = PdfReader(io.BytesIO(raw)); w = PdfWriter()
    for p in r.pages: w.add_page(p)
    w.encrypt(user_password=pw, owner_password=pw + 'x', algorithm=algo)
    with open(os.path.join(OUT, name), 'wb') as f: w.write(f)

hdfc = [
  [(40, '#HDFC Bank Credit Card Statement')],
  [(40, 'Name: TEST PERSON'), (300, 'Card No: 4485 31XX XXXX 1234'), (470, 'Visa Infinite')],
  [],
  [(40, 'Statement Date'), (150, 'Payment Due Date'), (270, 'Total Dues'), (390, 'Minimum Amount Due')],
  [(40, '10/12/2026'), (150, '05/01/2027'), (270, 'Rs. 12,345.67'), (390, 'Rs. 620.00')],
  [],
  [(40, 'Credit Limit'), (150, 'Available Credit Limit'), (300, 'Available Cash Limit')],
  [(40, '5,00,000.00'), (150, '4,87,654.33'), (300, '1,00,000.00')],
  [],
  [(40, 'Opening Balance'), (150, 'Payments/Credits'), (270, 'Purchases/Debits'), (390, 'Finance Charges'), (480, 'Total Dues')],
  [(40, '9,500.00'), (150, '10,500.00'), (270, '13,345.67'), (390, '0.00'), (480, '12,345.67')],
  [],
  [(40, '#Domestic Transactions')],
  [(40, 'Date'), (120, 'Transaction Description'), (400, 'Reward Points'), (480, 'Amount (in Rs.)')],
  [(40, '12/11/2026'), (120, 'SWIGGY BANGALORE'), (400, '41'), (480, '1,250.00')],
  [(40, '14/11/2026'), (120, 'AMAZON PAY INDIA PRIVATE LIMITED'), (400, '116'), (480, '3,499.00')],
  [(40, '15/11/2026'), (120, 'PAYMENT RECEIVED - THANK YOU'), (480, '10,000.00 Cr')],
  [(40, '18/11/2026'), (120, 'HPCL PETROL PUMP MUMBAI'), (480, '2,000.00')],
  [(40, '18/11/2026'), (120, 'FUEL SURCHARGE'), (480, '20.00')],
  [(40, '20/11/2026'), (120, 'BIGBASKET 98765432101'), (400, '71'), (480, '2,150.50')],
  [(40, '22/11/2026'), (120, 'NETFLIX.COM MUMBAI'), (400, '21'), (480, '649.00')],
  [(40, '25/11/2026'), (120, 'UBER INDIA SYSTEMS'), (400, '11'), (480, '345.00')],
  [(40, '28/11/2026'), (120, 'ANNUAL MEMBERSHIP FEE'), (480, '2,500.00')],
  [(40, '28/11/2026'), (120, 'IGST @18% ON FEE'), (480, '450.00')],
  'PAGE',
  [(40, 'Date'), (120, 'Transaction Description'), (400, 'Reward Points'), (480, 'Amount (in Rs.)')],
  [(40, '01/12/2026'), (120, 'STARBUCKS COFFEE BANDRA'), (400, '16'), (480, '482.17')],
  [(40, '05/12/2026'), (120, 'AMAZON PAY INDIA REFUND'), (480, '500.00 Cr')],
  [],
  [(40, '#Reward Points Summary')],
  [(40, 'Opening Balance'), (150, 'Earned'), (260, 'Redeemed'), (370, 'Closing Balance')],
  [(40, '1,20,000'), (150, '1,456'), (260, '0'), (370, '1,21,456')],
]
icici = [
  [(40, '#ICICI Bank Credit Card Statement')],
  [(40, 'Card Number 5241 75XX XXXX 5678'), (330, 'Statement Date 10/12/2026')],
  [(40, 'Total Amount Due'), (200, '8,420.00'), (330, 'Minimum Amount Due'), (470, '430.00')],
  [(40, 'Payment Due Date'), (200, '07/01/2027'), (330, 'Credit Limit'), (470, '2,00,000.00')],
  [(40, 'Previous Balance'), (200, '5,000.00'), (330, 'Available Credit'), (470, '1,91,580.00')],
  [],
  [(40, 'Date'), (100, 'SerNo.'), (170, 'Transaction Details'), (420, 'Reward Points'), (490, 'Amount')],
  [(40, '12-Nov-2026'), (100, '1234567890'), (170, 'ZOMATO LTD GURGAON'), (420, '12'), (490, '1,234.00')],
  [(40, '14-Nov-2026'), (100, '1234567891'), (170, 'PAYMENT RECEIVED THANK YOU'), (490, '5,000.00 CR')],
  [(40, '20-Nov-2026'), (100, '1234567892'), (170, 'APPLE.COM/BILL USD 12.99'), (490, '1,105.30')],
  [(40, '20-Nov-2026'), (100, '1234567893'), (170, 'FOREIGN CURRENCY TRANSACTION FEE'), (490, '38.69')],
  [(40, '23-Nov-2026'), (100, '1234567894'), (170, 'BIGBASKET BANGALORE'), (420, '20'), (490, '2,000.00')],
  [(40, '26-Nov-2026'), (100, '1234567895'), (170, 'AIRTEL PAYMENTS'), (420, '8'), (490, '799.00')],
  [(40, '30-Nov-2026'), (100, '1234567896'), (170, 'IRCTC WEB BOOKING NEW DELHI'), (420, '15'), (490, '1,543.01')],
  [(40, '04-Dec-2026'), (100, '1234567897'), (170, 'RAZORPAY SCHOOL FEES'), (490, '1,700.00')],
]
hsbc = [
  [(40, '#HSBC Credit Card Statement')],
  [(40, 'Card Number XXXX XXXX XX24 6813'), (330, 'Statement Date 08/12/2026')],
  [(40, 'Total Amount Due'), (200, '4,321.00'), (330, 'Minimum Amount Due'), (470, '216.05')],
  [(40, 'Payment Due Date'), (200, '23/12/2026'), (330, 'Credit Limit'), (470, '3,00,000.00')],
  [],
  [(40, 'Date'), (170, 'Transaction Details'), (490, 'Amount')],
  [(40, '20-Nov-2026'), (170, 'SWIGGY BANGALORE'), (490, '1,321.00')],
  [(40, '25-Nov-2026'), (170, 'INDIGO AIRLINES'), (490, '3,000.00')],
]
os.makedirs(OUT, exist_ok=True)
lock(pdf(hdfc), 'SYNT0101', 'AES-256', 'hdfc_stmt.pdf')
lock(pdf(icici), 'ICIC0202', 'AES-128', 'icici_stmt.pdf')
lock(pdf(hsbc), '150890246813', 'AES-256', 'hsbc_stmt.pdf')
print('ok', sorted(os.listdir(OUT)))
