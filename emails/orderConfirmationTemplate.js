let orderDataGlobal = {
    orderId: "ORD-00000000",
    total: "0.00",
    products: [],
    shippingAddress: {},
    date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
};

export const setOrderData = (data) => {
    orderDataGlobal = { ...orderDataGlobal, ...data };
};

export const orderConfirmationTemplate = (to, url) => {
    const { orderId, total, products, shippingAddress, date } = orderDataGlobal;
    
    return `
    <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" style="width:100%;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;padding:0;Margin:0">
<head>
<meta charset="UTF-8">
<meta content="width=device-width, initial-scale=1" name="viewport">
<meta name="x-apple-disable-message-reformatting">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Order Confirmation</title>
<style type="text/css">
    #outlook a {padding:0;}
    .ExternalClass {width:100%;}
    .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font, .ExternalClass td, .ExternalClass div {line-height:100%;}
    a {text-decoration: none;}
    body {font-family: Arial, sans-serif;}
</style>
</head>
<body style="width:100%;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;font-family:Arial, sans-serif;padding:0;Margin:0;background-color:#FAFAFA">
<table width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAFAFA">
<tr>
<td align="center">
<table width="600" cellspacing="0" cellpadding="0" style="background-color:#ffffff;">
<tr>
<td style="padding:20px; background-color:#232f3e;">
<table width="100%">
<tr>
<td align="center">
<img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" style="width:120px; height:30px;">
</td>
</tr>
</table>
</td>
</tr>
<tr>
<td style="padding:40px 20px;">
<table width="100%">
<tr>
<td align="center">
<h1 style="color:#333; font-size:24px; margin:0 0 20px 0;">Thank You for Your Order!</h1>
<p style="color:#666; font-size:16px; margin:0 0 10px 0;">Hi there,</p>
<p style="color:#666; font-size:16px; margin:0 0 30px 0;">Your order has been placed successfully. We're processing your order and will ship it soon!</p>
</td>
</tr>
</table>

<table width="100%" style="background-color:#f7f7f7; border-radius:8px; padding:20px; margin:20px 0;">
<tr>
<td>
<h2 style="color:#333; font-size:18px; margin:0 0 15px 0;">Order Details</h2>
<table width="100%" style="margin-bottom:15px;">
<tr>
<td style="padding:8px 0; color:#666;">Order ID:</td>
<td style="padding:8px 0; color:#333; font-weight:bold; text-align:right;">${orderId}</td>
</tr>
<tr>
<td style="padding:8px 0; color:#666;">Order Date:</td>
<td style="padding:8px 0; color:#333; text-align:right;">${date}</td>
</tr>
<tr>
<td style="padding:8px 0; color:#666; font-size:18px; font-weight:bold;">Total:</td>
<td style="padding:8px 0; color:#c45500; font-size:18px; font-weight:bold; text-align:right;">$${total}</td>
</tr>
</table>
</td>
</tr>
</table>

<table width="100%" style="margin:20px 0;">
<tr>
<td>
<h2 style="color:#333; font-size:18px; margin:0 0 15px 0;">Shipping Address</h2>
<p style="color:#666; font-size:14px; margin:0; line-height:1.6;">
${shippingAddress.firstName || 'John'} ${shippingAddress.lastName || 'Doe'}<br>
${shippingAddress.address1 || '123 Main Street'}<br>
${shippingAddress.address2 ? shippingAddress.address2 + '<br>' : ''}
${shippingAddress.city || 'New York'}, ${shippingAddress.state || 'NY'} ${shippingAddress.zipCode || '10001'}<br>
${shippingAddress.country || 'United States'}
</p>
</td>
</tr>
</table>

<table width="100%" style="margin:30px 0;">
<tr>
<td align="center">
<a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/profile/orders" style="background-color:#febd69; color:#232f3e; padding:12px 30px; text-decoration:none; border-radius:4px; font-size:16px; font-weight:bold; display:inline-block;">
Track Your Order
</a>
</td>
</tr>
</table>

<table width="100%" style="margin-top:40px;">
<tr>
<td style="border-top:1px solid #ddd; padding-top:20px;">
<p style="color:#666; font-size:12px; text-align:center; margin:0;">
If you have any questions, please contact our customer service.<br>
Thank you for shopping with us!
</p>
</td>
</tr>
</table>
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>
    `;
}
