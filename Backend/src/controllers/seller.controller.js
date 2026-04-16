const Order = require('../models/order');
const Book = require('../models/book.model');

exports.getSellerDashboard = async (req, res) => {
  try {
    const sellerId = req.user._id.toString(); // logged-in seller

    // 1️⃣ Seller ke saare books
    const books = await Book.find({ seller: sellerId });
    const totalBooksListed = books.length;
    const activeListings = books.filter(b => b.status === 'available').length;

    // 2️⃣ Seller ke orders (items level pe)
    const orders = await Order.find({
      'items.seller': sellerId
    }).sort({ createdAt: -1 });

    let totalEarnings = 0;
    let soldBooks = 0;
    let pendingOrders = 0;

    const recentSales = [];

    orders.forEach(order => {
      order.items.forEach(item => {
        if (item.seller === sellerId) {
          soldBooks += item.quantity;

          if (order.status !== 'cancelled') {
            totalEarnings += item.price * item.quantity;
          }

          if (order.status === 'created' || order.status === 'processing') {
            pendingOrders += 1;
          }

          recentSales.push({
            title: item.title,
            amount: item.price * item.quantity,
            orderId: order._id,
            date: order.createdAt,
            status: order.status
          });
        }
      });
    });

    res.json({
      success: true,
      data: {
        totalEarnings,
        totalBooksListed,
        activeListings,
        pendingOrders,
        soldBooks,
        recentSales: recentSales.slice(0, 5)
      }
    });

  } catch (err) {
    console.error('Seller dashboard error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to load seller dashboard'
    });
  }
};
