import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import { useAuth } from '../context/AuthContext';
import useBootstrap from '../hooks/useBootstrap';
import usePageTitle from '../hooks/usePageTitle';
import { formatINR } from '../utils';
import '../styles/admin.css';

const emptyUser = {
  _id: null,
  fullName: '',
  email: '',
  mobileNumber: '',
  shippingAddress: '',
  gender: 'male',
  pincode: '',
  password: '',
  role: 'user'
};

const emptyProduct = {
  _id: null,
  sku: '',
  name: '',
  price: '',
  image: '',
  category: 'iphone',
  specsText: '',
  inCategory: true,
  inStock: true,
  featuredType: 'none',
  order: 0
};

const userToForm = (user) => ({
  _id: user._id,
  fullName: user.fullName || '',
  email: user.email || '',
  mobileNumber: user.mobileNumber || '',
  shippingAddress: user.shippingAddress || '',
  gender: user.gender || 'male',
  pincode: user.pincode || '',
  password: '',
  role: user.role || 'user'
});

const productToForm = (product) => ({
  _id: product._id,
  sku: product.sku || '',
  name: product.name || '',
  price: product.price ?? '',
  image: product.image || '',
  category: product.category || 'iphone',
  specsText: (product.specs || [])
    .map((spec) => `${spec.label}:${spec.value}`)
    .join('\n'),
  inCategory: product.inCategory !== false,
  inStock: product.inStock !== false,
  featuredType: product.featuredType || 'none',
  order: product.order ?? 0
});

export default function AdminDashboard() {
  usePageTitle('Admin Panel');
  useBootstrap();

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [userForm, setUserForm] = useState(null);
  const [productForm, setProductForm] = useState(null);

  const fail = (requestError) => {
    if (requestError.response?.status === 401) {
      logout();
      navigate('/login', { replace: true });
      return;
    }
    setError(
      requestError.response?.data?.message ||
        'Something went wrong while talking to the server.'
    );
  };

  const loadAll = async () => {
    setLoading(true);
    setError('');

    try {
      const [userResponse, productResponse] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/products')
      ]);
      setUsers(userResponse.data);
      setProducts(productResponse.data);
    } catch (requestError) {
      fail(requestError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const openNewUser = () => {
    setError('');
    setNotice('');
    setProductForm(null);
    setTab('users');
    setUserForm({ ...emptyUser });
  };

  const openUser = (row) => {
    setError('');
    setNotice('');
    setProductForm(null);
    setTab('users');
    setUserForm(userToForm(row));
  };

  const openNewProduct = () => {
    setError('');
    setNotice('');
    setUserForm(null);
    setTab('products');
    setProductForm({ ...emptyProduct });
  };

  const openProduct = (row) => {
    setError('');
    setNotice('');
    setUserForm(null);
    setTab('products');
    setProductForm(productToForm(row));
  };

  const saveUser = async (event) => {
    event.preventDefault();
    if (!userForm) return;

    setSaving(true);
    setError('');
    setNotice('');

    const payload = {
      fullName: userForm.fullName,
      email: userForm.email,
      mobileNumber: userForm.mobileNumber,
      shippingAddress: userForm.shippingAddress,
      gender: userForm.gender,
      pincode: userForm.pincode,
      role: userForm.role
    };

    if (userForm.password) {
      payload.password = userForm.password;
    }

    try {
      if (userForm._id) {
        await api.put(`/admin/users/${userForm._id}`, payload);
        setNotice('User updated successfully.');
      } else {
        await api.post('/admin/users', payload);
        setNotice('User created successfully.');
      }
      setUserForm(null);
      await loadAll();
    } catch (requestError) {
      fail(requestError);
    } finally {
      setSaving(false);
    }
  };

  const removeUser = async (row) => {
    if (!window.confirm(`Delete ${row.fullName} (${row.email})?`)) return;

    setError('');
    setNotice('');

    try {
      await api.delete(`/admin/users/${row._id}`);
      setNotice('User deleted.');
      if (userForm?._id === row._id) setUserForm(null);
      await loadAll();
    } catch (requestError) {
      fail(requestError);
    }
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    if (!productForm) return;

    setSaving(true);
    setError('');
    setNotice('');

    const payload = {
      sku: productForm.sku,
      name: productForm.name,
      price: productForm.price,
      image: productForm.image,
      category: productForm.category,
      specs: productForm.specsText,
      inCategory: productForm.inCategory,
      inStock: productForm.inStock,
      featuredType: productForm.featuredType === 'none' ? null : productForm.featuredType,
      order: Number(productForm.order) || 0
    };

    try {
      if (productForm._id) {
        await api.put(`/admin/products/${productForm._id}`, payload);
        setNotice('Product updated successfully.');
      } else {
        await api.post('/admin/products', payload);
        setNotice('Product created successfully.');
      }
      setProductForm(null);
      await loadAll();
    } catch (requestError) {
      fail(requestError);
    } finally {
      setSaving(false);
    }
  };

  const removeProduct = async (row) => {
    if (!window.confirm(`Delete ${row.name} (${row.sku})?`)) return;

    setError('');
    setNotice('');

    try {
      await api.delete(`/admin/products/${row._id}`);
      setNotice('Product deleted.');
      if (productForm?._id === row._id) setProductForm(null);
      await loadAll();
    } catch (requestError) {
      fail(requestError);
    }
  };

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setUserForm(null);
    setProductForm(null);
    setError('');
    setNotice('');
  };

  return (
    <>
      <SiteHeader />

      <main className="container admin-main py-4">
        <section className="admin-hero mb-4">
          <div>
            <p className="admin-eyebrow">ADMIN</p>
            <h1>Store Control Panel</h1>
            <p>
              Signed in as <strong>{user?.email}</strong>. Manage customer accounts and the
              product catalogue from one place.
            </p>
          </div>
          <div className="d-flex gap-2">
            <Link to="/" className="btn btn-light btn-sm">
              View Store
            </Link>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Logout
            </button>
          </div>
        </section>

        {error && <div className="alert alert-danger">{error}</div>}
        {notice && <div className="alert alert-success">{notice}</div>}

        <ul className="nav nav-pills admin-tabs mb-3">
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${tab === 'users' ? 'active' : ''}`}
              onClick={() => switchTab('users')}
            >
              Users <span className="badge text-bg-light">{users.length}</span>
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${tab === 'products' ? 'active' : ''}`}
              onClick={() => switchTab('products')}
            >
              Products <span className="badge text-bg-light">{products.length}</span>
            </button>
          </li>
        </ul>

        {tab === 'users' && userForm && (
          <div className="card admin-card admin-form-card mb-4">
            <div className="card-body">
              <div className="d-flex align-items-start justify-content-between mb-3">
                <div>
                  <h2 className="h4 mb-1">
                    {userForm._id ? 'Edit user' : 'Add a new user'}
                  </h2>
                  <p className="admin-muted mb-0">
                    {userForm._id
                      ? 'Leave the password blank to keep the current password.'
                      : 'All fields are required when creating a user.'}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setUserForm(null)}
                ></button>
              </div>

              <form onSubmit={saveUser}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full name</label>
                    <input
                      className="form-control"
                      name="fullName"
                      value={userForm.fullName}
                      onChange={(event) =>
                        setUserForm({ ...userForm, fullName: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={userForm.email}
                      onChange={(event) =>
                        setUserForm({ ...userForm, email: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Mobile number</label>
                    <input
                      className="form-control"
                      name="mobileNumber"
                      value={userForm.mobileNumber}
                      onChange={(event) =>
                        setUserForm({ ...userForm, mobileNumber: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Gender</label>
                    <select
                      className="form-select"
                      name="gender"
                      value={userForm.gender}
                      onChange={(event) =>
                        setUserForm({ ...userForm, gender: event.target.value })
                      }
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Pincode</label>
                    <input
                      className="form-control"
                      name="pincode"
                      value={userForm.pincode}
                      onChange={(event) =>
                        setUserForm({ ...userForm, pincode: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-8">
                    <label className="form-label">Shipping address</label>
                    <input
                      className="form-control"
                      name="shippingAddress"
                      value={userForm.shippingAddress}
                      onChange={(event) =>
                        setUserForm({ ...userForm, shippingAddress: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">
                      {userForm._id ? 'New password (optional)' : 'Password'}
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      value={userForm.password}
                      onChange={(event) =>
                        setUserForm({ ...userForm, password: event.target.value })
                      }
                      minLength={6}
                      required={!userForm._id}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Role</label>
                    <select
                      className="form-select"
                      name="role"
                      value={userForm.role}
                      onChange={(event) =>
                        setUserForm({ ...userForm, role: event.target.value })
                      }
                      disabled={userForm._id === user?.id}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                    {userForm._id === user?.id && (
                      <div className="form-text">You cannot change your own role.</div>
                    )}
                  </div>
                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-dark" disabled={saving}>
                      {saving ? 'Saving...' : userForm._id ? 'Save changes' : 'Create user'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setUserForm(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {tab === 'products' && productForm && (
          <div className="card admin-card admin-form-card mb-4">
            <div className="card-body">
              <div className="d-flex align-items-start justify-content-between mb-3">
                <div>
                  <h2 className="h4 mb-1">
                    {productForm._id ? 'Edit product' : 'Add a new product'}
                  </h2>
                  <p className="admin-muted mb-0">
                    Use the same image path format as the store, for example
                    /Images/Products/iphone transparent/iPhone 16 128 GB.png
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setProductForm(null)}
                ></button>
              </div>

              <form onSubmit={saveProduct}>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label">SKU</label>
                    <input
                      className="form-control"
                      name="sku"
                      value={productForm.sku}
                      onChange={(event) =>
                        setProductForm({ ...productForm, sku: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-8">
                    <label className="form-label">Product name</label>
                    <input
                      className="form-control"
                      name="name"
                      value={productForm.name}
                      onChange={(event) =>
                        setProductForm({ ...productForm, name: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      name="category"
                      value={productForm.category}
                      onChange={(event) =>
                        setProductForm({ ...productForm, category: event.target.value })
                      }
                    >
                      <option value="iphone">iPhone</option>
                      <option value="mac">Mac</option>
                      <option value="ipad">iPad</option>
                      <option value="watch">Watch</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Price (INR)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="price"
                      min="0"
                      value={productForm.price}
                      onChange={(event) =>
                        setProductForm({ ...productForm, price: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Featured type</label>
                    <select
                      className="form-select"
                      name="featuredType"
                      value={productForm.featuredType}
                      onChange={(event) =>
                        setProductForm({ ...productForm, featuredType: event.target.value })
                      }
                    >
                      <option value="none">Not featured</option>
                      <option value="mobile">Featured mobile</option>
                      <option value="laptop">Featured laptop</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">Display order</label>
                    <input
                      type="number"
                      className="form-control"
                      name="order"
                      min="0"
                      value={productForm.order}
                      onChange={(event) =>
                        setProductForm({ ...productForm, order: event.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-8">
                    <label className="form-label">Image path</label>
                    <input
                      className="form-control"
                      name="image"
                      value={productForm.image}
                      onChange={(event) =>
                        setProductForm({ ...productForm, image: event.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-4 d-flex align-items-end">
                    <div>
                      <div className="form-check mb-2">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="inCategory"
                          checked={productForm.inCategory}
                          onChange={(event) =>
                            setProductForm({
                              ...productForm,
                              inCategory: event.target.checked
                            })
                          }
                        />
                        <label className="form-check-label" htmlFor="inCategory">
                          Show on category and all-products pages
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="inStock"
                          checked={productForm.inStock}
                          onChange={(event) =>
                            setProductForm({
                              ...productForm,
                              inStock: event.target.checked
                            })
                          }
                        />
                        <label className="form-check-label" htmlFor="inStock">
                          In stock (uncheck to mark out of stock)
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8">
                    <label className="form-label">Specs (one per line, Label:Value)</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      name="specsText"
                      placeholder={'OS:ios17\nRom:512GB'}
                      value={productForm.specsText}
                      onChange={(event) =>
                        setProductForm({ ...productForm, specsText: event.target.value })
                      }
                    ></textarea>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Image preview</label>
                    <div>
                      {productForm.image ? (
                        <img
                          src={productForm.image}
                          alt="Product preview"
                          className="admin-preview"
                          onError={(event) => {
                            event.currentTarget.style.visibility = 'hidden';
                          }}
                          onLoad={(event) => {
                            event.currentTarget.style.visibility = 'visible';
                          }}
                        />
                      ) : (
                        <p className="admin-muted mb-0">No image path yet.</p>
                      )}
                    </div>
                  </div>
                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-dark" disabled={saving}>
                      {saving
                        ? 'Saving...'
                        : productForm._id
                          ? 'Save changes'
                          : 'Create product'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setProductForm(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="card admin-card">
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between mb-3">
                <h2 className="h4 mb-0">Customers and admins</h2>
                <button type="button" className="btn btn-dark btn-sm" onClick={openNewUser}>
                  Add user
                </button>
              </div>

              <div className="table-responsive">
                <table className="table table-hover admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>Role</th>
                      <th>Joined</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr>
                        <td colSpan="6" className="text-center py-4">
                          Loading users...
                        </td>
                      </tr>
                    )}
                    {!loading && users.length === 0 && (
                      <tr>
                        <td colSpan="6" className="text-center py-4">
                          No users found.
                        </td>
                      </tr>
                    )}
                    {!loading &&
                      users.map((row) => (
                        <tr key={row._id}>
                          <td>
                            <span className="fw-semibold">{row.fullName}</span>
                            {row._id === user?.id && (
                              <span className="badge text-bg-dark ms-2">You</span>
                            )}
                          </td>
                          <td>{row.email}</td>
                          <td>{row.mobileNumber}</td>
                          <td>
                            <span
                              className={`badge ${
                                row.role === 'admin'
                                  ? 'text-bg-danger'
                                  : 'text-bg-secondary'
                              }`}
                            >
                              {row.role}
                            </span>
                          </td>
                          <td>
                            {row.createdAt
                              ? new Date(row.createdAt).toLocaleDateString('en-IN')
                              : '—'}
                          </td>
                          <td className="text-end admin-actions">
                            <button
                              type="button"
                              className="btn btn-outline-dark btn-sm"
                              onClick={() => openUser(row)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => removeUser(row)}
                              disabled={row._id === user?.id}
                              title={
                                row._id === user?.id
                                  ? 'You cannot delete your own account'
                                  : ''
                              }
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'products' && (
          <div className="card admin-card">
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between mb-3">
                <h2 className="h4 mb-0">Product catalogue</h2>
                <button
                  type="button"
                  className="btn btn-dark btn-sm"
                  onClick={openNewProduct}
                >
                  Add product
                </button>
              </div>

              <div className="table-responsive">
                <table className="table table-hover admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>SKU</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Listing</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr>
                        <td colSpan="8" className="text-center py-4">
                          Loading products...
                        </td>
                      </tr>
                    )}
                    {!loading && products.length === 0 && (
                      <tr>
                        <td colSpan="8" className="text-center py-4">
                          No products found.
                        </td>
                      </tr>
                    )}
                    {!loading &&
                      products.map((row) => (
                        <tr key={row._id}>
                          <td>
                            <img
                              src={row.image}
                              alt=""
                              className="admin-product-thumb"
                              onError={(event) => {
                                event.currentTarget.style.visibility = 'hidden';
                              }}
                            />
                          </td>
                          <td>{row.sku}</td>
                          <td>
                            <span className="fw-semibold">{row.name}</span>
                          </td>
                          <td className="text-capitalize">{row.category}</td>
                          <td>{formatINR(row.price)}</td>
                          <td>
                            <span
                              className={`badge ${
                                row.inStock === false
                                  ? 'text-bg-danger'
                                  : 'text-bg-success'
                              }`}
                            >
                              {row.inStock === false ? 'Out of stock' : 'In stock'}
                            </span>
                          </td>
                          <td>
                            {row.inCategory && (
                              <span className="badge text-bg-success me-1">Store</span>
                            )}
                            {row.featuredType && (
                              <span className="badge text-bg-info me-1 text-capitalize">
                                Featured {row.featuredType}
                              </span>
                            )}
                            {!row.inCategory && !row.featuredType && (
                              <span className="badge text-bg-secondary">Hidden</span>
                            )}
                          </td>
                          <td className="text-end admin-actions">
                            <button
                              type="button"
                              className="btn btn-outline-dark btn-sm"
                              onClick={() => openProduct(row)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => removeProduct(row)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </>
  );
}
