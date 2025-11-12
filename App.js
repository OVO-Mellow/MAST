import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';

// Simple state management for navigation
const App = () => {
  const [currentScreen, setCurrentScreen] = useState('Welcome');
  const [userType, setUserType] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [table, setTable] = useState([]);

  // Simple navigation function
  const navigate = (screen) => {
    setCurrentScreen(screen);
  };

  // Improved add to table function with console.log notification
  const addToTable = (item) => {
    setTable(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        console.log(`✅ Item Updated: ${item.name} quantity increased to ${existing.quantity + 1}`);
        return prev.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      const price = typeof item.price === 'string' 
        ? parseInt(item.price.replace('R', '')) 
        : item.price;
      
      console.log(`✅ Added to Table: ${item.name} has been added to your table! Price: ${item.price}`);
      
      return [...prev, { 
        ...item, 
        quantity: 1, 
        price: price 
      }];
    });
  };

  // Remove from table function
  const removeFromTable = (itemId) => {
    setTable(prev => prev.filter(item => item.id !== itemId));
  };

  // Checkout function 
  const handleCheckout = () => {
    Alert.alert('Checkout clicked, table items:', table.length);
    
    if (!table || table.length === 0) {
      Alert.alert('❌ Table Empty: Please add items to your table before checkout.');
      return;
    }

    const total = table.reduce((sum, item) => {
      // Ensure price is a number
      const price = typeof item.price === 'number' ? item.price : parseInt(item.price.replace('R', '')) || 0;
      return sum + (price * (item.quantity || 1));
    }, 0);
    
    console.log('Total calculated:', total);
    
    console.log(
      'Checkout initiated:',
      `Your order total is R${total}. Proceed with payment?`
    );
    
    // Simulate payment confirmation
    console.log(
      'Order Confirmed!',
      `Thank you for your order! Your food will be prepared soon.\nTotal: R${total}\nYou will receive a confirmation SMS shortly.`
    );
    
    setTable([]);
    navigate('Menu');
  };

  // Make reservation function with console.log notification
  const makeReservation = (date, time) => {
    if (!date || !time) {
      console.log('❌ Missing Information: Please select both date and time for your reservation.');
      return;
    }

    const newReservation = {
      id: Date.now().toString(),
      date,
      time,
      status: 'pending'
    };

    setReservations(prev => [...prev, newReservation]);
    
    console.log(
      '✅ Reservation Requested Successfully!',
      `Date: ${date}\nTime: ${time}\nYour reservation has been submitted for confirmation. You will receive a confirmation email and SMS shortly.\nThank you for choosing Savored by Christoffel!`
    );
    
    navigate('Menu');
  };

  // Admin functions with console.log notifications
  const acceptReservation = (reservationId) => {
    const reservation = reservations.find(r => r.id === reservationId);
    setReservations(prev => 
      prev.map(res => 
        res.id === reservationId ? { ...res, status: 'confirmed' } : res
      )
    );
    
    console.log(
      '✅ Reservation Confirmed',
      `Reservation for ${reservation.date} at ${reservation.time} has been confirmed. Confirmation message sent to customer.`
    );
  };

  const declineReservation = (reservationId) => {
    const reservation = reservations.find(r => r.id === reservationId);
    setReservations(prev => prev.filter(res => res.id !== reservationId));
    
    console.log(
      '❌ Reservation Declined',
      `Reservation for ${reservation.date} at ${reservation.time} has been declined. Notification sent to customer.`
    );
  };

  // Menu management functions for admin
  const [menuData, setMenuData] = useState({
    Starters: [
      { id: '1', name: 'Sliders paired with Salmon', price: 'R80', category: 'Starters' },
      { id: '2', name: 'Sashimi paired with soy sauce & wasabi', price: 'R75', category: 'Starters' },
      { id: '3', name: 'Spinach Artichoke', price: 'R55', category: 'Starters' },
      { id: '4', name: 'Mozzarella Sticks with Marinara Sauce', price: 'R65', category: 'Starters' },
      { id: '5', name: 'Small Russet Potatoes', price: 'R50', category: 'Starters' },
      { id: '6', name: 'Fried Oysters', price: 'R100', category: 'Starters' },
    ],
    'Main Course': [
      { id: '7', name: 'Beef Wellington', price: 'R180', category: 'Main Course' },
      { id: '8', name: 'Roast Duck Breast with cherry port sauce', price: 'R145', category: 'Main Course' },
      { id: '9', name: 'Rack of Lamb with rosemary crust and mint jus', price: 'R150', category: 'Main Course' },
      { id: '10', name: 'Seared Salmon with beurre blanc and asparagus', price: 'R165', category: 'Main Course' },
      { id: '11', name: 'Lobster Thermidor with creamy cognac sauce', price: 'R200', category: 'Main Course' },
      { id: '12', name: 'Miso-Glazed Black Cod with bok choy', price: 'R170', category: 'Main Course' },
    ],
    Desserts: [
      { id: '13', name: 'Chocolate Mousse with whipped cream & dark chocolate shards', price: 'R80', category: 'Desserts' },
      { id: '14', name: 'Flourless Chocolate Torte with raspberry coulis', price: 'R50', category: 'Desserts' },
      { id: '15', name: 'Lemon Tart with torched meringue', price: 'R75', category: 'Desserts' },
      { id: '16', name: 'Poached Pears in red wine syrup', price: 'R60', category: 'Desserts' },
      { id: '17', name: 'Crème Brûlée with caramelized sugar crust', price: 'R120', category: 'Desserts' },
    ],
  });

  // Add new menu item with console.log notification
  const handleAddItem = (newItemName, newItemPrice, activeTab, setNewItemName, setNewItemPrice) => {
    if (!newItemName || !newItemPrice) {
      console.log('❌ Missing Information: Please enter both name and price for the new item.');
      return false;
    }

    const formattedPrice = newItemPrice.startsWith('R') ? newItemPrice : `R${newItemPrice}`;
    const newItem = {
      id: Date.now().toString(),
      name: newItemName,
      price: formattedPrice,
      category: activeTab
    };

    setMenuData(prev => ({
      ...prev,
      [activeTab]: [...prev[activeTab], newItem]
    }));

    setNewItemName('');
    setNewItemPrice('');
    
    console.log(
      '✅ Menu Item Added Successfully!',
      `"${newItemName}" has been added to ${activeTab} menu. Price: ${formattedPrice}`
    );
    return true;
  };

  // Edit menu item
  const handleEditItem = (itemId, editItemName, editItemPrice, activeTab, setEditingItem, setEditItemName, setEditItemPrice) => {
    if (!editItemName || !editItemPrice) {
      console.log('❌ Missing Information: Please enter both name and price.');
      return false;
    }

    const formattedPrice = editItemPrice.startsWith('R') ? editItemPrice : `R${editItemPrice}`;
    
    setMenuData(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(item =>
        item.id === itemId
          ? {
              ...item,
              name: editItemName,
              price: formattedPrice
            }
          : item
      )
    }));

    setEditingItem(null);
    setEditItemName('');
    setEditItemPrice('');
    
    console.log('✅ Success: Menu item updated successfully!');
    return true;
  };

  // Delete menu item
  const handleDeleteItem = (item, activeTab) => {
    console.log(`🗑️ Delete Menu Item: Are you sure you want to delete "${item.name}"?`);
    
    setMenuData(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].filter(menuItem => menuItem.id !== item.id)
    }));
    
    console.log(`✅ Item Deleted: ${item.name} has been removed from the menu.`);
  };

  // Render different screens based on state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Welcome':
        return <WelcomeScreen navigate={navigate} />;
      case 'SignUp':
        return <SignUpScreen navigate={navigate} />;
      case 'Login':
        return <LoginScreen navigate={navigate} setUserType={setUserType} />;
      case 'ForgotPassword':
        return <ForgotPasswordScreen navigate={navigate} />;
      case 'Menu':
        return <MenuScreen navigate={navigate} addToTable={addToTable} menuData={menuData} />;
      case 'Reservations':
        return <ReservationsScreen navigate={navigate} makeReservation={makeReservation} />;
      case 'AdminMenu':
        return (
          <AdminMenuScreen 
            navigate={navigate} 
            menuData={menuData}
            handleAddItem={handleAddItem}
            handleEditItem={handleEditItem}
            handleDeleteItem={handleDeleteItem}
          />
        );
      case 'ReservationsList':
        return (
          <ReservationsListScreen 
            navigate={navigate} 
            reservations={reservations}
            acceptReservation={acceptReservation}
            declineReservation={declineReservation}
          />
        );
      case 'Table':
        return (
          <TableScreen 
            navigate={navigate} 
            table={table}
            removeFromTable={removeFromTable}
            handleCheckout={handleCheckout}
          />
        );
      case 'AdminDashboard':
        return (
          <AdminDashboard 
            navigate={navigate} 
            reservations={reservations}
          />
        );
      default:
        return <WelcomeScreen navigate={navigate} />;
    }
  };

  return (
    <View style={styles.container}>
      {renderScreen()}
    </View>
  );
};

// Professional Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 25,
    color: '#000000ff',
    fontFamily: 'System',
  },
  subHeader: {
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 15,
    color: '#0d1115ff',
    fontFamily: 'System',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 12,
    color: '#2c3e50',
    paddingLeft: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#817d7aff',
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    fontSize: 16,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  button: {
    backgroundColor: '#000000ff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  secondaryButton: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
    borderWidth: 2,
    borderColor: '#000000ff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  secondaryButtonText: {
    color: '#000000ff',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  adminButton: {
    backgroundColor: '#2c3e50',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  adminButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  menuItem: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#817d7aff',
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
    fontFamily: 'System',
  },
  menuItemPrice: {
    fontSize: 16,
    color: '#050301ff',
    fontWeight: '700',
    fontFamily: 'System',
  },
  backButton: {
    padding: 12,
    margin: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  backButtonText: {
    fontSize: 20,
    color: '#000000ff',
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  tagline: {
    fontSize: 18,
    textAlign: 'center',
    color: '#7f8c8d',
    fontStyle: 'italic',
    marginBottom: 20,
    fontWeight: '500',
    fontFamily: 'System',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#5d6d7e',
    lineHeight: 22,
    marginBottom: 25,
    fontFamily: 'System',
  },
  calendarContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timeSlot: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 10,
    marginVertical: 5,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
  },
  reservationItem: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    padding: 16,
    borderRadius: 12,
    marginVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#84817fff',
  },
  tabText: {
    fontWeight: '600',
    color: '#7f8c8d',
    fontFamily: 'System',
  },
  activeTabText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  statsCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000ff',
    fontFamily: 'System',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 5,
    fontWeight: '600',
    fontFamily: 'System',
  },
  dateInput: {
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    fontSize: 16,
    backgroundColor: '#ffffff',
    textAlign: 'center',
    fontWeight: '600',
    color: '#2c3e50',
  },
  reservationStatus: {
    padding: 6,
    borderRadius: 12,
    marginLeft: 10,
  },
  statusPending: {
    backgroundColor: '#f39c12',
  },
  statusConfirmed: {
    backgroundColor: '#27ae60',
  },
  statusText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  categoryTab: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 5,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  activeCategoryTab: {
    backgroundColor: '#000000ff',
    borderColor: '#000000ff',
  },
  categoryTabText: {
    fontWeight: '600',
    color: '#7f8c8d',
    fontFamily: 'System',
  },
  activeCategoryTabText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});

// Screen Components

const WelcomeScreen = ({ navigate }) => {
  return (
    <ScrollView style={{ flex: 1, padding: 25, backgroundColor: '#f8f9fa' }}>
      <View style={{ alignItems: 'center', marginTop: 40 }}>
        <Text style={styles.header}>Savored by Christoffel</Text>
        <Text style={styles.tagline}>Where Every Meal is a Signature Dish.</Text>
        
        <Text style={styles.description}>
          Enjoy personalized dining with top private chefs, brought right to your table. 
          Fresh ingredients, custom menus, unforgettable meals all at your fingertips.
        </Text>
        
        <Text style={[styles.tagline, { color: '#000000ff', marginBottom: 40 }]}>
          Bon appétit!
        </Text>

        <View style={{ width: '100%', paddingHorizontal: 10 }}>
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => navigate('Login')}
          >
            <Text style={styles.secondaryButtonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.button}
            onPress={() => navigate('SignUp')}
          >
            <Text style={styles.buttonText}>Sign-Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const SignUpScreen = ({ navigate }) => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleSignUp = () => {
    if (!name || !surname || !password || !phone || !email) {
      console.log('❌ Missing Information: Please fill in all fields.');
      return;
    }
    console.log(
      '🎉 Account Created Successfully!',
      `Welcome to Savored by Christoffel, ${name}!\nYour account has been created and you can now make reservations and orders.`
    );
    navigate('Menu');
  };

  return (
    <ScrollView style={{ flex: 1, padding: 25, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Welcome')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Create Account</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Name"
        placeholderTextColor="#95a5a6"
        value={name}
        onChangeText={setName}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Surname"
        placeholderTextColor="#95a5a6"
        value={surname}
        onChangeText={setSurname}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#95a5a6"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Cellphone Number"
        placeholderTextColor="#95a5a6"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#95a5a6"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TouchableOpacity style={styles.button} onPress={handleSignUp}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigate('Login')}>
        <Text style={{ textAlign: 'center', marginTop: 20, color: '#7f8c8d', fontWeight: '600' }}>
          Have an account? Login
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const LoginScreen = ({ navigate, setUserType }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (userType = 'customer') => {
    if (!name || !password) {
      console.log('❌ Missing Information: Please enter both name and password.');
      return;
    }

    // Admin credentials check
    if (userType === 'admin') {
      if (name.toLowerCase() === 'admin' && password === 'admin123') {
        setUserType('admin');
        console.log('👑 Welcome Back, Administrator! You have successfully logged into the admin dashboard.');
        navigate('AdminDashboard');
      } else {
        console.log('❌ Invalid Credentials: Invalid admin username or password.');
      }
    } else {
      // Regular customer login
      setUserType('customer');
      console.log(`👋 Welcome Back! Great to see you again, ${name}!`);
      navigate('Menu');
    }
  };

  const fillAdminCredentials = () => {
    setName('admin');
    setPassword('admin123');
    console.log('🔑 Admin Credentials: Admin credentials filled. Click "Admin Login" to .');
  };

  return (
    <ScrollView style={{ flex: 1, padding: 25, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Welcome')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Login</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#95a5a6"
        value={name}
        onChangeText={setName}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#95a5a6"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={() => navigate('ForgotPassword')}>
        <Text style={{ textAlign: 'right', marginBottom: 20, color: '#6a6968ff', fontWeight: '600' }}>
          Forgot Password
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => handleLogin('customer')}>
        <Text style={styles.buttonText}>Customer Login</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.adminButton}
        onPress={() => handleLogin('admin')}
      >
        <Text style={styles.adminButtonText}>Admin Login</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.secondaryButton}
        onPress={fillAdminCredentials}
      >
        <Text style={styles.secondaryButtonText}>Fill Admin Credentials</Text>
      </TouchableOpacity>

      <View style={{ marginTop: 20, padding: 15, backgroundColor: '#fff8f0', borderRadius: 10 }}>
        <Text style={{ color: '#000000ff', fontWeight: '600', textAlign: 'center' }}>
          Admin Demo Credentials:
        </Text>
        <Text style={{ color: '#7f8c8d', textAlign: 'center', marginTop: 5 }}>
          Username: admin{"\n"}
          Password: admin123
        </Text>
      </View>
    </ScrollView>
  );
};

const ForgotPasswordScreen = ({ navigate }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleResetPassword = () => {
    if (!newPassword || !confirmPassword) {
      console.log('❌ Missing Information: Please enter both password fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      console.log('❌ Password Mismatch: Passwords do not match. Please try again.');
      return;
    }

    console.log(
      '✅ Password Reset Successful!',
      'Your password has been reset successfully! You can now login with your new password.'
    );
    navigate('Login');
  };

  return (
    <ScrollView style={{ flex: 1, padding: 25, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Login')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Reset Password</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Enter New Password"
        placeholderTextColor="#95a5a6"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Re-enter Password"
        placeholderTextColor="#95a5a6"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />
      
      <Text style={{ marginBottom: 20, fontStyle: 'italic', color: '#f39c12', textAlign: 'center', fontWeight: '600' }}>
        Don't forget this one too 
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
        <Text style={styles.buttonText}>Reset Password</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const MenuScreen = ({ navigate, addToTable, menuData }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Starters');

  // Filter menu items based on search query and active category
  const filteredItems = menuData[activeCategory].filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Welcome')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Menu</Text>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search (e.g. Starters, Main Course, Desserts, Salmon, Beef)"
        placeholderTextColor="#95a5a6"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Category Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 20 }}
        contentContainerStyle={{ paddingHorizontal: 5 }}
      >

        {Object.keys(menuData).map(category => (
          <TouchableOpacity
            key={category}
            onPress={() => setActiveCategory(category)}
            style={[
              styles.categoryTab,
              activeCategory === category && styles.activeCategoryTab
            ]}
          >
            <Text style={[
              styles.categoryTabText,
              activeCategory === category && styles.activeCategoryTabText
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {Object.keys(menuData).length > 0 && (
  <Text style={{
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center'
  }}>
    Average Price of All Meals In Menu: R{
      (
  Object.values(menuData)
    .flat()
    .map(item => parseFloat(item.price)) 
    .filter(price => !isNaN(price))      
    .reduce((sum, price) => sum + price, 0) /
  Object.values(menuData)
    .flat()
    .filter(item => !isNaN(parseFloat(item.price))).length || 50
).toFixed(2)
    }
  </Text>
)}
      <Text style={styles.sectionHeader}>{activeCategory}</Text>
      
      {filteredItems.length === 0 ? (
        <View style={[styles.menuItem, { alignItems: 'center' }]}>
          <Text style={[styles.menuItemName, { color: '#7f8c8d' }]}>No items found</Text>
          <Text style={[styles.menuItemPrice, { color: '#95a5a6' }]}>
            Try a different search term or category
          </Text>
        </View>
      ) : (
        filteredItems.map(item => (
          <View key={item.id} style={styles.menuItem}>
            <Text style={styles.menuItemName}>{item.name}</Text>
            <Text style={styles.menuItemPrice}>{item.price}</Text>
            <TouchableOpacity 
              style={[styles.button, { marginTop: 12, padding: 12 }]}
              onPress={() => addToTable(item)}
            >
              <Text style={styles.buttonText}>Add to table</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigate('Reservations')}
      >
        <Text style={styles.buttonText}>Make a reservation</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.secondaryButton}
        onPress={() => navigate('Table')}
      >
        <Text style={styles.secondaryButtonText}>View Table</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const ReservationsScreen = ({ navigate, makeReservation }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [customDate, setCustomDate] = useState('');

  const timeSlots = [
    '07h00 - 08h00', '08h00 - 09h00', '09h00 - 10h00', '10h00 - 11h00',
    '11h00 - 12h00', '12h00 - 13h00', '13h00 - 14h00', '14h00 - 15h00',
    '15h00 - 16h00', '16h00 - 17h00'
  ];

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setCustomDate(date);
  };

  const handleMakeReservation = () => {
    const dateToUse = customDate || selectedDate;
    if (!dateToUse || !selectedTime) {
      console.log('❌ Missing Information: Please select both date and time for your reservation.');
      return;
    }

    makeReservation(dateToUse, selectedTime);
  };

  const CalendarView = () => (
    <View style={styles.calendarContainer}>
      <Text style={[styles.subHeader, { textAlign: 'center', marginBottom: 15 }]}>Pick a date</Text>
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text style={{ fontWeight: 'bold', color: '#2c3e50', marginBottom: 8 }}>July</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[5,6,7,8,9,10,11,12,13,14,15,16].map(day => (
              <TouchableOpacity 
                key={day} 
                style={{ 
                  padding: 8, 
                  margin: 2,
                  backgroundColor: selectedDate === `${day} July` ? '#000000ff' : '#f8f9fa',
                  borderRadius: 6
                }}
                onPress={() => handleDateSelect(`${day} July`)}
              >
                <Text style={{ 
                  color: selectedDate === `${day} July` ? '#ffffff' : '#7f8c8d',
                  fontWeight: selectedDate === `${day} July` ? 'bold' : 'normal'
                }}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text style={{ fontWeight: 'bold', color: '#2c3e50', marginBottom: 8 }}>August</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[1,2,3,4,5,6,7,8,9,10,11,12].map(day => (
              <TouchableOpacity 
                key={day} 
                style={{ 
                  padding: 8, 
                  margin: 2,
                  backgroundColor: selectedDate === `${day} August` ? '#000000ff' : '#f8f9fa',
                  borderRadius: 6
                }}
                onPress={() => handleDateSelect(`${day} August`)}
              >
                <Text style={{ 
                  color: selectedDate === `${day} August` ? '#ffffff' : '#7f8c8d',
                  fontWeight: selectedDate === `${day} August` ? 'bold' : 'normal'
                }}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text style={{ fontWeight: 'bold', color: '#2c3e50', marginBottom: 8 }}>September</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[1,2,3,4,5,6,7,8,9,10,11,12].map(day => (
              <TouchableOpacity 
                key={day} 
                style={{ 
                  padding: 8, 
                  margin: 2,
                  backgroundColor: selectedDate === `${day} September` ? '#000000ff' : '#f8f9fa',
                  borderRadius: 6
                }}
                onPress={() => handleDateSelect(`${day} September`)}
              >
                <Text style={{ 
                  color: selectedDate === `${day} September` ? '#ffffff' : '#7f8c8d',
                  fontWeight: selectedDate === `${day} September` ? 'bold' : 'normal'
                }}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <Text style={{ textAlign: 'center', color: '#7f8c8d', fontStyle: 'italic', marginBottom: 10 }}>
        Or enter custom date:
      </Text>
      
      <TextInput
        style={styles.dateInput}
        placeholder="e.g., 27th of November"
        placeholderTextColor="#95a5a6"
        value={customDate}
        onChangeText={setCustomDate}
        onFocus={() => setSelectedDate('')} // Clear calendar selection when typing
      />
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Menu')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Reservations</Text>
      
      <CalendarView />
      
      <Text style={styles.sectionHeader}>Pick a time</Text>
      {timeSlots.map((time, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.timeSlot,
            selectedTime === time && { borderColor: '#060505ff', backgroundColor: '#c4c0bcff' }
          ]}
          onPress={() => setSelectedTime(time)}
        >
          <Text style={[
            { color: '#2c3e50', fontWeight: '600' },
            selectedTime === time && { color: '#0d0804ff', fontWeight: '700' }
          ]}>
            {time}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity 
        style={[
          styles.button,
          (!selectedTime || (!selectedDate && !customDate)) && { opacity: 0.6 }
        ]}
        onPress={handleMakeReservation}
        disabled={!selectedTime || (!selectedDate && !customDate)}
        
      >
        <Text style={styles.buttonText}>Make reservation</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const AdminDashboard = ({ navigate, reservations }) => {
  const pendingCount = reservations.filter(r => r.status === 'pending').length;
  const confirmedCount = reservations.filter(r => r.status === 'confirmed').length;
  const totalRevenue = reservations.filter(r => r.status === 'confirmed').length * 200;

  const handleCustomerManagement = () => {
    console.log(
      '👥 Customer Management',
      'Customer management system would include:\n• View all customers\n• Customer profiles\n• Order history\n• Contact information\n• Loyalty program status'
    );
  };

  const handleReportsAnalytics = () => {
    console.log(
      '📊 Reports & Analytics',
      'Analytics dashboard would include:\n• Revenue reports\n• Popular menu items\n• Customer demographics\n• Reservation trends\n• Peak hours analysis'
    );
  };

  return (
    <ScrollView style={{ flex: 1, padding: 25, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Welcome')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Admin Dashboard</Text>
      
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 }}>
        <View style={styles.statsCard}>
          <Text style={styles.statNumber}>{reservations.length}</Text>
          <Text style={styles.statLabel}>Total Bookings</Text>
        </View>
        
        <View style={styles.statsCard}>
          <Text style={styles.statNumber}>{pendingCount}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        
        <View style={styles.statsCard}>
          <Text style={styles.statNumber}>R{totalRevenue}</Text>
          <Text style={styles.statLabel}>Revenue</Text>
        </View>
        
        <View style={styles.statsCard}>
          <Text style={styles.statNumber}>18</Text>
          <Text style={styles.statLabel}>Menu Items</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigate('AdminMenu')}
      >
        <Text style={styles.buttonText}>Manage Menu</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigate('ReservationsList')}
      >
        <Text style={styles.buttonText}>View Reservations ({pendingCount} pending)</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.secondaryButton} onPress={handleCustomerManagement}>
        <Text style={styles.secondaryButtonText}>Customer Management</Text>
      </TouchableOpacity>
      

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: '#c0392b', marginTop: 20 }]}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const AdminMenuScreen = ({ navigate, menuData, handleAddItem, handleEditItem, handleDeleteItem }) => {
  const [activeTab, setActiveTab] = useState('Starters');
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [editItemName, setEditItemName] = useState('');
  const [editItemPrice, setEditItemPrice] = useState('');

  // Start editing an item
  const startEditingItem = (item) => {
    setEditingItem(item);
    setEditItemName(item.name);
    setEditItemPrice(item.price.replace('R', ''));
  };

  // Save edited item
  const saveEditItem = () => {
    if (handleEditItem(editingItem.id, editItemName, editItemPrice, activeTab, setEditingItem, setEditItemName, setEditItemPrice)) {
      // Success handled in the function
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingItem(null);
    setEditItemName('');
    setEditItemPrice('');
  };

  // Add new item
  const addNewItem = () => {
    handleAddItem(newItemName, newItemPrice, activeTab, setNewItemName, setNewItemPrice);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('AdminDashboard')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Menu Management</Text>
      
      <View style={styles.tabContainer}>
        {Object.keys(menuData).map(tab => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab
            ]}
          >
            <Text style={[
              styles.tabText,
              activeTab === tab && styles.activeTabText
            ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Add New Item Form */}
      <View style={[styles.menuItem, { marginBottom: 20 }]}>
        <Text style={[styles.menuItemName, { marginBottom: 15 }]}>Add New Menu Item</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Item Name"
          placeholderTextColor="#95a5a6"
          value={newItemName}
          onChangeText={setNewItemName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Price (e.g., 80 or R80)"
          placeholderTextColor="#95a5a6"
          value={newItemPrice}
          onChangeText={setNewItemPrice}
          keyboardType="numeric"
        />
        
        <TouchableOpacity 
          style={[styles.button, { marginTop: 10 }]} 
          onPress={addNewItem}
        >
          <Text style={styles.buttonText}>Add Item to {activeTab}</Text>
        </TouchableOpacity>
      </View>

      {/* Edit Item Form (shown when editing) */}
      {editingItem && (
        <View style={[styles.menuItem, { marginBottom: 20, backgroundColor: '#fff8f0' }]}>
          <Text style={[styles.menuItemName, { marginBottom: 15 }]}>Edit Menu Item</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Item Name"
            placeholderTextColor="#95a5a6"
            value={editItemName}
            onChangeText={setEditItemName}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Price"
            placeholderTextColor="#95a5a6"
            value={editItemPrice}
            onChangeText={setEditItemPrice}
            keyboardType="numeric"
          />
          
          <View style={{ flexDirection: 'row', marginTop: 10 }}>
            <TouchableOpacity 
              style={[styles.button, { flex: 1, marginRight: 5, padding: 8 }]}
              onPress={saveEditItem}
            >
              <Text style={styles.buttonText}>Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.secondaryButton, { flex: 1, marginLeft: 5, padding: 8 }]}
              onPress={cancelEdit}
            >
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <Text style={styles.sectionHeader}>{activeTab} ({menuData[activeTab].length} items)</Text>
      
      {menuData[activeTab].length === 0 ? (
        <View style={[styles.menuItem, { alignItems: 'center' }]}>
          <Text style={[styles.menuItemName, { color: '#7f8c8d' }]}>No items in this category</Text>
          <Text style={[styles.menuItemPrice, { color: '#95a5a6' }]}>
            Add some items using the form above
          </Text>
        </View>
      ) : (
        menuData[activeTab].map(item => (
          <View key={item.id} style={styles.menuItem}>
            <Text style={styles.menuItemName}>{item.name}</Text>
            <Text style={styles.menuItemPrice}>{item.price}</Text>
            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              <TouchableOpacity 
                style={[styles.button, { flex: 1, marginRight: 5, padding: 8 }]}
                onPress={() => startEditingItem(item)}
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.adminButton, { flex: 1, marginLeft: 5, padding: 8 }]}
                onPress={() => handleDeleteItem(item, activeTab)}
              >
                <Text style={styles.adminButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
};

const ReservationsListScreen = ({ navigate, reservations, acceptReservation, declineReservation }) => {
  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('AdminDashboard')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Reservations Management</Text>
      
      {reservations.length === 0 ? (
        <View style={[styles.menuItem, { alignItems: 'center' }]}>
          <Text style={[styles.menuItemName, { color: '#7f8c8d' }]}>No reservations yet</Text>
          <Text style={[styles.menuItemPrice, { color: '#95a5a6' }]}>All reservations will appear here</Text>
        </View>
      ) : (
        reservations.map((reservation, index) => (
          <View key={reservation.id} style={styles.reservationItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.menuItemName}>Booking #{index + 1}</Text>
              <Text style={[styles.menuItemPrice, { fontSize: 14 }]}>
                {reservation.date} at {reservation.time}
              </Text>
              <View style={[
                styles.reservationStatus,
                reservation.status === 'pending' ? styles.statusPending : styles.statusConfirmed
              ]}>
                <Text style={styles.statusText}>
                  {reservation.status.toUpperCase()}
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity 
                style={{ backgroundColor: '#e74c3c', padding: 10, borderRadius: 8, marginLeft: 8 }}
                onPress={() => declineReservation(reservation.id)}
              >
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>Decline</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={{ backgroundColor: '#27ae60', padding: 10, borderRadius: 8, marginLeft: 8 }}
                onPress={() => acceptReservation(reservation.id)}
              >
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
};

const TableScreen = ({ navigate, table, removeFromTable, handleCheckout }) => {
  const total = table.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f8f9fa' }}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigate('Menu')}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <Text style={styles.header}>Your Table</Text>
      
      {table.length === 0 ? (
        <View style={[styles.menuItem, { alignItems: 'center' }]}>
          <Text style={[styles.menuItemName, { color: '#7f8c8d' }]}>Your table is empty</Text>
          <Text style={[styles.menuItemPrice, { color: '#95a5a6' }]}>Add some delicious items from the menu!</Text>
        </View>
      ) : (
        <>
          {table.map(item => (
            <View key={item.id} style={styles.reservationItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuItemName}>{item.name}</Text>
                <Text style={[styles.menuItemPrice, { fontSize: 14 }]}>R{item.price} x {item.quantity}</Text>
              </View>
              <Text style={[styles.menuItemPrice, { fontWeight: 'bold' }]}>R{item.price * item.quantity}</Text>
              <TouchableOpacity 
                style={{ backgroundColor: '#e74c3c', padding: 8, borderRadius: 6, marginLeft: 10 }}
                onPress={() => removeFromTable(item.id)}
              >
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>Remove</Text>
              </TouchableOpacity>
            </View>
          ))}

          <View style={[styles.menuItem, { marginTop: 20 }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#2c3e50' }}>Total:</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000000ff' }}>R{total}</Text>
            </View>
            
            <TouchableOpacity style={styles.button} onPress={handleCheckout}>
              <Text style={styles.buttonText}>Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
          
        </>
      )}
    </ScrollView>
  );
};

export default App;