import React, { useState } from 'react';
import { ShoppingCart, Users, Package, Home, Plus, X } from 'lucide-react';

const ElectronicsStoreApp = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const [products, setProducts] = useState([
    { id: 1, name: 'Samsung Phone', category: 'Mobile', price: 45000, stock: 25 },
    { id: 2, name: 'HP Laptop', category: 'Computer', price: 85000, stock: 15 },
    { id: 3, name: 'Sony Headphones', category: 'Audio', price: 8000, stock: 40 },
    { id: 4, name: 'LG TV', category: 'Television', price: 35000, stock: 20 },
  ]);

  const [customers, setCustomers] = useState([
    { id: 1, name: 'Ali Ahmed', phone: '0300-1234567', email: 'ali@email.com' },
    { id: 2, name: 'Sara Khan', phone: '0321-9876543', email: 'sara@email.com' },
    { id: 3, name: 'Usman Shah', phone: '0333-5551234', email: 'usman@email.com' },
  ]);

  const [sales, setSales] = useState([
    { id: 1, customer: 'Ali Ahmed', product: 'Samsung Phone', amount: 45000, date: '2025-01-01' },
    { id: 2, customer: 'Sara Khan', product: 'Sony Headphones', amount: 16000, date: '2025-01-02' },
  ]);

  const [showProductForm, setShowProductForm] = useState(false);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showSaleForm, setShowSaleForm] = useState(false);

  const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '', stock: '' });
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '' });
  const [newSale, setNewSale] = useState({ customerId: '', productId: '', quantity: 1 });

  // Add Product
  const handleAddProduct = () => {
    if (newProduct.name && newProduct.category && newProduct.price && newProduct.stock) {
      const product = {
        id: products.length + 1,
        name: newProduct.name,
        category: newProduct.category,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock)
      };
      setProducts([...products, product]);
      setNewProduct({ name: '', category: '', price: '', stock: '' });
      setShowProductForm(false);
      alert('Product added successfully!');
    } else {
      alert('Please fill all fields!');
    }
  };

  // Add Customer
  const handleAddCustomer = () => {
    if (newCustomer.name && newCustomer.phone && newCustomer.email) {
      const customer = {
        id: customers.length + 1,
        name: newCustomer.name,
        phone: newCustomer.phone,
        email: newCustomer.email
      };
      setCustomers([...customers, customer]);
      setNewCustomer({ name: '', phone: '', email: '' });
      setShowCustomerForm(false);
      alert('Customer added successfully!');
    } else {
      alert('Please fill all fields!');
    }
  };

  // Add Sale
  const handleAddSale = () => {
    if (newSale.customerId && newSale.productId) {
      const customer = customers.find(c => c.id === parseInt(newSale.customerId));
      const product = products.find(p => p.id === parseInt(newSale.productId));
      
      if (customer && product) {
        const sale = {
          id: sales.length + 1,
          customer: customer.name,
          product: product.name,
          amount: product.price * newSale.quantity,
          date: new Date().toISOString().split('T')[0]
        };
        setSales([...sales, sale]);
        setNewSale({ customerId: '', productId: '', quantity: 1 });
        setShowSaleForm(false);
        alert('Sale recorded successfully!');
      }
    } else {
      alert('Please select customer and product!');
    }
  };

  // Home Page
  const HomePage = () => (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-gray-800">Electronics Store Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-xl shadow-lg">
          <Package className="w-12 h-12 mb-4" />
          <p className="text-lg opacity-90">Total Products</p>
          <p className="text-4xl font-bold mt-2">{products.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-xl shadow-lg">
          <Users className="w-12 h-12 mb-4" />
          <p className="text-lg opacity-90">Total Customers</p>
          <p className="text-4xl font-bold mt-2">{customers.length}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-xl shadow-lg">
          <ShoppingCart className="w-12 h-12 mb-4" />
          <p className="text-lg opacity-90">Total Sales</p>
          <p className="text-4xl font-bold mt-2">{sales.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Sales</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Customer</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Product</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Amount</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{sale.customer}</td>
                  <td className="px-4 py-3">{sale.product}</td>
                  <td className="px-4 py-3 font-semibold text-green-600">Rs. {sale.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600">{sale.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Products Page
  const ProductsPage = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-800">Products</h1>
        <button
          onClick={() => setShowProductForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {showProductForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Add New Product</h2>
              <button onClick={() => setShowProductForm(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., iPhone 15"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
                >
                  <option value="">Select Category</option>
                  <option value="Mobile">Mobile</option>
                  <option value="Computer">Computer</option>
                  <option value="Audio">Audio</option>
                  <option value="Television">Television</option>
                  <option value="Tablet">Tablet</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price (Rs.)</label>
                <input
                  type="number"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., 45000"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Stock Quantity</label>
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., 50"
                />
              </div>

              <button
                onClick={handleAddProduct}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
              >
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <p className="text-2xl font-bold text-blue-600 mb-2">Rs. {product.price.toLocaleString()}</p>
              <p className={`text-sm font-semibold ${product.stock < 20 ? 'text-red-500' : 'text-green-500'}`}>
                Stock: {product.stock} units
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Customers Page
  const CustomersPage = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-800">Customers</h1>
        <button
          onClick={() => setShowCustomerForm(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Customer
        </button>
      </div>

      {showCustomerForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Add New Customer</h2>
              <button onClick={() => setShowCustomerForm(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Customer Name</label>
                <input
                  type="text"
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-green-500 focus:outline-none"
                  placeholder="e.g., Ahmed Ali"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="text"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-green-500 focus:outline-none"
                  placeholder="e.g., 0300-1234567"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-green-500 focus:outline-none"
                  placeholder="e.g., ahmed@email.com"
                />
              </div>

              <button
                onClick={handleAddCustomer}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
              >
                Save Customer
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">ID</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Name</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Phone</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Email</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold text-gray-700">{customer.id}</td>
                  <td className="px-4 py-3">{customer.name}</td>
                  <td className="px-4 py-3 text-gray-600">{customer.phone}</td>
                  <td className="px-4 py-3 text-blue-600">{customer.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Sales Page
  const SalesPage = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-800">Sales Records</h1>
        <button
          onClick={() => setShowSaleForm(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold"
        >
          <Plus className="w-5 h-5" />
          Record Sale
        </button>
      </div>

      {showSaleForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Record New Sale</h2>
              <button onClick={() => setShowSaleForm(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Customer</label>
                <select
                  value={newSale.customerId}
                  onChange={(e) => setNewSale({...newSale, customerId: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-purple-500 focus:outline-none"
                >
                  <option value="">Choose Customer</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>{customer.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Product</label>
                <select
                  value={newSale.productId}
                  onChange={(e) => setNewSale({...newSale, productId: e.target.value})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-purple-500 focus:outline-none"
                >
                  <option value="">Choose Product</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name} - Rs. {product.price.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  value={newSale.quantity}
                  onChange={(e) => setNewSale({...newSale, quantity: parseInt(e.target.value)})}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-purple-500 focus:outline-none"
                  min="1"
                />
              </div>

              <button
                onClick={handleAddSale}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold"
              >
                Save Sale
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">ID</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Customer</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Product</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Amount</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold text-gray-700">{sale.id}</td>
                  <td className="px-4 py-3">{sale.customer}</td>
                  <td className="px-4 py-3">{sale.product}</td>
                  <td className="px-4 py-3 font-bold text-green-600">Rs. {sale.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600">{sale.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">Electronics Store</span>
            </div>
            
            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentPage('home')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'home' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="font-medium">Home</span>
              </button>
              
              <button
                onClick={() => setCurrentPage('products')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'products' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Package className="w-5 h-5" />
                <span className="font-medium">Products</span>
              </button>
              
              <button
                onClick={() => setCurrentPage('customers')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'customers' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Users className="w-5 h-5" />
                <span className="font-medium">Customers</span>
              </button>
              
              <button
                onClick={() => setCurrentPage('sales')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'sales' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="font-medium">Sales</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'products' && <ProductsPage />}
        {currentPage === 'customers' && <CustomersPage />}
        {currentPage === 'sales' && <SalesPage />}
      </main>
    </div>
  );
};

export default ElectronicsStoreApp;