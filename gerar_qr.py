import qrcode

qr = qrcode.QRCode(
    version=None,
    error_correction=qrcode.constants.ERROR_CORRECT_M,
    box_size=12,
    border=4,
)
qr.add_data("https://ecossistema-gamma.vercel.app/")
qr.make(fit=True)

img = qr.make_image(fill_color="black", back_color="white")
img.save("qrcode-educafito.png")