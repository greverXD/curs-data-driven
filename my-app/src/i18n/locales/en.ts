export default {
  categories: {
    all: 'All',
    sneakers: 'Sneakers',
    tshirts: 'T-shirts',
    jackets: 'Jackets',
    pants: 'Pants',
    hoodies: 'Hoodies',
    accessories: 'Accessories',
    shorts: 'Shorts',
    shirts: 'Shirts'
  },
  nav: {
    home: 'Home',
    catalog: 'Catalog',
    new: 'New arrivals',
    sale: 'Sale',
    account: 'Account',
    cart: 'Cart',
    menu: 'Menu',
    login: 'Log in',
    logout: 'Log out'
  },
  footer: {
    tagline: 'Style starts here',
    info: 'Information',
    faq: 'Frequently asked questions',
    delivery: 'Delivery',
    returns: 'Returns',
    contacts: 'Contacts',
    help: 'Help',
    faqShort: 'FAQ',
    payment: 'Payment',
    track: 'Track order',
    social: 'Social media'
  },
  home: {
    heroTitle: 'New collection',
    heroButton: 'Shop now',
    subscribeTitle: 'Subscribe and get 20% off',
    subscribeText: 'Be the first to know about new arrivals and sales',
    popular: 'Popular products',
    categories: 'Categories'
  },
  catalog: {
    title: 'Catalog',
    filter: 'Filter',
    price: 'Price',
    noSort: 'No sorting',
    priceAsc: 'Price: low to high',
    priceDesc: 'Price: high to low',
    newTitle: 'New arrivals',
    newSubtitle: 'The latest arrivals of the season',
    saleTitle: 'Sale',
    saleSubtitle: 'The best discounted deals'
  },
  product: {
    size: 'Size',
    inStock: 'In stock: {count}',
    outOfStock: 'Out of stock',
    addToCart: 'Add to cart',
    chooseSize: 'Please choose a size'
  },
  cart: {
    emptyTitle: 'Your cart is empty',
    emptyText: 'Add some products to start shopping',
    toCatalog: 'Go to catalog',
    title: 'Cart',
    empty: 'Your cart is empty',
    total: 'Total: {total}',
    name: 'Your name',
    phone: 'Phone',
    address: 'Delivery address',
    comment: 'Comment',
    payCard: '💳 Card',
    payCash: '💵 Cash',
    checkingOut: 'Placing order...',
    checkout: 'Place order',
    success: 'Your order has been placed'
  },
  charts: {
    visits: 'Visits'
  },
  payment: {
    title: 'Payment',
    secureTitle: 'Secure payments',
    secureText: 'All payments are protected to the PCI DSS standard',
    cardsTitle: 'Bank cards',
    cardsBrands: 'Visa, MasterCard, MIR',
    cardsInstant: '• Instant crediting',
    cards3ds: '• 3D Secure protection',
    cardsRefund: '• Refunds to your card',
    walletsTitle: 'E-wallets',
    walletsBrands: 'YooMoney, QIWI, WebMoney',
    walletsFast: '• Fast checkout',
    walletsNoFee: '• No fees',
    walletsRefund: '• Easy refunds'
  },
  authSuccess: {
    title: 'Signing in with Google',
    wait: 'Please wait, signing you in...',
    errorTitle: 'Error',
    back: 'Back',
    error: 'Authorization failed'
  },
  track: {
    title: 'Track your order',
    enterNumber: '🔍 Enter your order number',
    numberLabel: 'Order number',
    placeholder: 'For example: ORDER-123456',
    numberHint: 'You can find the order number in your confirmation email',
    button: 'Track order',
    order: 'Order',
    placed: 'Order placed',
    inTransit: 'Order in transit',
    currentLocation: 'Current location: {city}',
    expected: 'Expected delivery',
    statusTitle: 'Order status',
    statusText: 'Follow the status in real time',
    deliveryTitle: 'Delivery',
    deliveryText: 'Information about the current location',
    notificationsTitle: 'Notifications',
    notificationsText: 'SMS and email updates about delivery',
    status: {
      inTransit: 'In transit'
    },
    city: {
      moscow: 'Moscow'
    }
  },
  account: {
    title: 'My account',
    subtitle: 'Manage your account and orders',
    tabs: {
      profile: 'Profile',
      orders: 'My orders',
      favorites: 'Favorites',
      addresses: 'Addresses',
      payment: 'Payment',
      settings: 'Settings'
    },
    loading: 'Loading...',
    profile: {
      title: 'Personal details',
      subtitle: 'Your account information',
      email: 'Email',
      save: 'Save changes'
    },
    orders: {
      title: 'My orders',
      subtitle: 'Your purchase history',
      empty: 'No orders yet',
      order: 'Order #{id}',
      items: 'Items: {count}'
    },
    favorites: {
      empty: 'No favorite products yet'
    },
    addresses: {
      title: 'Addresses',
      subtitle: 'Saved delivery addresses',
      add: 'Add',
      empty: 'No addresses yet',
      remove: 'Remove'
    },
    payment: {
      title: 'Payment methods',
      subtitle: 'Manage your bank cards',
      empty: 'No cards yet',
      emptyText: 'Add a card for faster checkout',
      add: 'Add card'
    },
    settings: {
      title: 'Settings',
      subtitle: 'Personalize your account',
      emailNotifications: 'Email notifications',
      emailNotificationsText: 'Receive news and updates'
    }
  },
  orderStatus: {
    PENDING: 'Pending',
    PAID: 'Paid',
    DELIVERED: 'Delivered'
  },
  auth: {
    login: {
      title: 'Log in',
      loading: 'Logging in...',
      submit: 'Log in',
      noAccount: 'Don\'t have an account?',
      register: 'Sign up',
      error: 'Login failed'
    },
    fields: {
      email: 'Email',
      password: 'Password',
      name: 'Name',
      code: 'Enter the code'
    },
    demo: {
      title: 'Demo access',
      customer: 'Customer',
      admin: 'Admin (view only)',
      password: 'Password for both',
      loginCustomer: 'Log in as customer',
      loginAdmin: 'Log in as admin'
    },
    register: {
      title: 'Sign up',
      demoNote: 'Confirmation emails aren\'t delivered on the demo server: the free hosting blocks outgoing mail. To explore the shop, sign in with Google or use the',
      demoNoteLink: 'demo account',
      creating: 'Creating...',
      submit: 'Create account',
      confirmTitle: 'Confirmation',
      codeSent: 'We sent a code to {email}',
      confirm: 'Confirm',
      resendIn: 'Resend in {seconds} s',
      resend: 'Send again',
      haveAccount: 'Already have an account?',
      login: 'Log in',
      minPassword: 'At least 6 characters',
      codeResent: 'The code has been sent again 📩',
      checkEmail: 'Check your email 📩',
      error: 'Something went wrong',
      sendError: 'Failed to send'
    },
    errors: {
      userNotFound: 'User not found',
      invalidPassword: 'Wrong password',
      useGoogle: 'This account was created with Google — please sign in with Google',
      verifyEmail: 'Please confirm your email',
      invalidEmail: 'Invalid email',
      userExists: 'User already exists',
      invalidCode: 'Invalid code'
    }
  },
  faq: {
    title: 'Frequently asked questions',
    notFound: 'Didn\'t find an answer?',
    contactUs: 'Contact us',
    items: {
      order: {
        q: 'How do I place an order?',
        a: 'Choose a product, add it to the cart and go to checkout.'
      },
      payment: {
        q: 'Which payment methods are available?',
        a: 'We accept bank cards, Apple Pay and Google Pay.'
      },
      delivery: {
        q: 'How much does delivery cost?',
        a: 'The cost depends on your region.'
      }
    }
  },
  contacts: {
    title: 'Contacts',
    getInTouch: 'Get in touch',
    phone: '📞 Phone',
    email: '✉ Email',
    address: '📍 Address',
    city: 'Moscow',
    writeUs: 'Write to us',
    namePlaceholder: 'Your name',
    messagePlaceholder: 'Message...',
    send: 'Send message'
  },
  delivery: {
    title: 'Delivery',
    packTitle: 'Packaging',
    packText: 'Secure packaging for every order',
    shipTitle: 'Shipping',
    shipText: 'All over Russia',
    receiveTitle: 'Pickup',
    receiveText: 'A convenient way to receive your order',
    methodsTitle: 'Delivery methods',
    courier: 'Courier delivery',
    courierPrice: 'Moscow and St. Petersburg — {price}',
    freeFrom: 'Free from {price}',
    courierTime: 'Time: 1–2 business days',
    post: 'Russian Post',
    postPrice: 'All over Russia — from {price}',
    postTime: 'Time: 5–14 business days',
    pickup: 'Pickup points',
    pickupPrice: 'CDEK, Boxberry — from {price}',
    pickupTime: 'Time: 2–5 business days',
    termsTitle: 'Delivery terms',
    termFree: '• Free delivery from {price}',
    termCod: '• Cash on delivery available',
    termFitting: '• Try before you buy',
    termSms: '• SMS notifications',
    termSameDay: '• Same-day delivery (order before 12:00)',
    internationalTitle: 'International delivery',
    internationalText: 'Delivery to CIS and European countries is calculated individually.'
  },
  returns: {
    title: 'Returns and exchanges',
    days: '30 days to return',
    daysText: 'You can return an item within 30 days',
    conditions: 'Return conditions',
    unused: 'The item has not been used',
    unusedText: 'All tags and original packaging are intact',
    condition: 'The item is in its original condition',
    conditionText: 'No signs of wear or damage',
    receipt: 'Proof of purchase',
    receiptText: 'A receipt or the order number will do'
  },
  admin: {
    title: 'Dashboard',
    nav: {
      overview: 'Overview',
      market: 'Market',
      orders: 'Orders',
      customers: 'Customers',
      geography: 'Geography',
      analytics: 'Analytics',
      products: 'Products',
      settings: 'Settings'
    },
    period: {
      '7d': '7 days',
      '30d': '30 days',
      '90d': '90 days'
    },
    region: {
      all: 'All regions',
      minsk: 'Minsk',
      brest: 'Brest',
      vitebsk: 'Vitebsk',
      gomel: 'Gomel',
      grodno: 'Grodno',
      mogilev: 'Mogilev'
    },
    reset: 'Reset',
    stats: {
      revenue: 'Revenue',
      orders: 'Orders',
      users: 'Users',
      visits: 'Visits',
      productViews: 'Product views',
      addedToCart: 'Added to cart',
      ordersPlaced: 'Orders placed'
    },
    noOrders: 'No orders yet',
    noData: 'No data yet',
    sold: 'Sold: {count}',
    orders: {
      title: 'Orders',
      all: 'All',
      id: 'ID: {id}',
      table: {
        id: 'ID',
        user: 'Customer',
        total: 'Total',
        status: 'Status',
        date: 'Date'
      },
      details: 'Order details',
      name: 'Name:',
      phone: 'Phone:',
      address: 'Address:',
      payment: 'Payment:',
      comment: 'Comment:',
      items: 'Items',
      size: 'Size: {size}',
      quantity: 'Quantity: {count}',
      prev: '← Prev',
      next: 'Next →'
    },
    dashboard: {
      loading: 'Loading dashboard...',
      revenueByDay: 'Revenue by day',
      ordersByDay: 'Orders by day',
      popular: 'Popular products',
      recent: 'Recent orders'
    },
    events: {
      pageView: 'Page views',
      productView: 'Product views',
      addToCart: 'Added to cart',
      orders: 'Orders'
    },
    market: {
      topCategories: 'Top categories',
      conversion: 'Conversion',
      productToCart: 'Product → Cart',
      cartToOrder: 'Cart → Order',
      aov: 'Average order value',
      topSizes: 'Top sizes'
    },
    customers: {
      recent: 'Recent sign-ups',
      ip: 'IP: {ip}',
      mostActive: 'Most active',
      activity: 'Activity: {count}',
      orders: 'Orders: {count}',
      totalSpent: 'Total spent: {sum}',
      browsers: 'Browser analytics',
      chrome: 'Chrome users: {count}',
      mobile: 'Mobile users: {count}'
    },
    geo: {
      browsers: 'Browsers',
      devices: 'Devices',
      os: 'Operating systems'
    },
    analytics: {
      loading: 'Loading analytics...',
      funnel: 'Funnel',
      visitsByHour: 'Visits by hour',
      revenue: 'Revenue',
      timeline: 'Activity timeline',
      heatmap: 'Heatmap',
      guest: 'Guest',
      action: {
        PAGE_VIEW: 'viewed page',
        PRODUCT_VIEW: 'viewed product',
        ADD_TO_CART: 'added to cart',
        ORDER_CREATED: 'created order'
      }
    },
    products: {
      loading: 'Loading...',
      create: 'Create product',
      title: 'Title',
      selectCategory: 'Select category',
      description: 'Description',
      discount: 'Discount %',
      variant: 'Variant {n}',
      size: 'Size',
      color: 'Color',
      price: 'Price',
      stock: 'Stock',
      addVariant: '+ Variant',
      createButton: 'Create',
      list: 'Products',
      discountValue: 'Discount: {percent}%',
      delete: 'Delete',
      stockValue: 'Stock: {count}',
      error: 'The action failed'
    },
    demo: {
      banner: 'Demo mode: you can look around, but changes are not saved.',
      readOnlyError: 'Demo mode: changes are disabled'
    },
    sidebarTitle: 'Admin'
  },
  paymentMethod: {
    CARD: 'Card',
    CASH: 'Cash'
  }
}
