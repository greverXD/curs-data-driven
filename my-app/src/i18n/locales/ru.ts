export default {
  categories: {
    all: 'Все',
    sneakers: 'Кроссовки',
    tshirts: 'Футболки',
    jackets: 'Куртки',
    pants: 'Штаны',
    hoodies: 'Худи',
    accessories: 'Аксессуары',
    shorts: 'Шорты',
    shirts: 'Рубашки'
  },
  nav: {
    home: 'Главная',
    catalog: 'Каталог',
    new: 'Новинки',
    sale: 'Распродажа',
    account: 'Аккаунт',
    cart: 'Корзина',
    menu: 'Меню',
    login: 'Войти',
    logout: 'Выйти'
  },
  footer: {
    tagline: 'Стиль начинается здесь',
    info: 'Информация',
    faq: 'Часто задаваемые вопросы',
    delivery: 'Доставка',
    returns: 'Возврат',
    contacts: 'Контакты',
    help: 'Помощь',
    faqShort: 'FAQ',
    payment: 'Оплата',
    track: 'Отследить заказ',
    social: 'Соц сети'
  },
  home: {
    heroTitle: 'Новая коллекция',
    heroButton: 'В каталог',
    subscribeTitle: 'Подпишись и получи -20%',
    subscribeText: 'Следи за новинками и скидками',
    popular: 'Популярные товары',
    categories: 'Категории'
  },
  catalog: {
    title: 'Каталог',
    filter: 'Фильтр',
    price: 'Цена',
    noSort: 'Без сортировки',
    priceAsc: 'По возрастанию',
    priceDesc: 'По убыванию',
    newTitle: 'Новинки',
    newSubtitle: 'Последние поступления сезона',
    saleTitle: 'Распродажа',
    saleSubtitle: 'Лучшие предложения со скидками'
  },
  product: {
    size: 'Размер',
    inStock: 'В наличии: {count}',
    outOfStock: 'Нет в наличии',
    addToCart: 'Добавить в корзину',
    chooseSize: 'Выберите размер'
  },
  cart: {
    emptyTitle: 'Ваша корзина пуста',
    emptyText: 'Добавьте товары, чтобы начать покупки',
    toCatalog: 'Перейти в каталог',
    title: 'Корзина',
    empty: 'Корзина пуста',
    total: 'Итого: {total}',
    name: 'Ваше имя',
    phone: 'Телефон',
    address: 'Адрес доставки',
    comment: 'Комментарий',
    payCard: '💳 Карта',
    payCash: '💵 Наличными',
    checkingOut: 'Оформление...',
    checkout: 'Оформить заказ',
    success: 'Заказ успешно оформлен'
  },
  charts: {
    visits: 'Посещения'
  },
  payment: {
    title: 'Оплата',
    secureTitle: 'Безопасные платежи',
    secureText: 'Все платежи защищены по стандарту PCI DSS',
    cardsTitle: 'Банковские карты',
    cardsBrands: 'Visa, MasterCard, МИР',
    cardsInstant: '• Мгновенное зачисление',
    cards3ds: '• 3D Secure защита',
    cardsRefund: '• Возврат на карту',
    walletsTitle: 'Электронные кошельки',
    walletsBrands: 'ЮMoney, QIWI, WebMoney',
    walletsFast: '• Быстрая оплата',
    walletsNoFee: '• Без комиссии',
    walletsRefund: '• Удобный возврат'
  },
  authSuccess: {
    title: 'Вход через Google',
    wait: 'Подождите, авторизуем вас...',
    errorTitle: 'Ошибка',
    back: 'Назад',
    error: 'Ошибка авторизации'
  },
  track: {
    title: 'Отследить заказ',
    enterNumber: '🔍 Введите номер заказа',
    numberLabel: 'Номер заказа',
    placeholder: 'Например: ORDER-123456',
    numberHint: 'Номер заказа можно найти в письме-подтверждении',
    button: 'Отследить заказ',
    order: 'Заказ',
    placed: 'Заказ оформлен',
    inTransit: 'Заказ в пути',
    currentLocation: 'Текущее местоположение: {city}',
    expected: 'Ожидаемая доставка',
    statusTitle: 'Статус заказа',
    statusText: 'Отслеживайте статус в реальном времени',
    deliveryTitle: 'Доставка',
    deliveryText: 'Информация о текущем местоположении',
    notificationsTitle: 'Уведомления',
    notificationsText: 'SMS и email о статусе доставки',
    status: {
      inTransit: 'В пути'
    },
    city: {
      moscow: 'Москва'
    }
  },
  account: {
    title: 'Личный кабинет',
    subtitle: 'Управление аккаунтом и заказами',
    tabs: {
      profile: 'Профиль',
      orders: 'Мои заказы',
      favorites: 'Избранное',
      addresses: 'Адреса',
      payment: 'Оплата',
      settings: 'Настройки'
    },
    loading: 'Загрузка...',
    profile: {
      title: 'Личные данные',
      subtitle: 'Информация вашего аккаунта',
      email: 'Email',
      save: 'Сохранить изменения'
    },
    orders: {
      title: 'Мои заказы',
      subtitle: 'История ваших покупок',
      empty: 'Заказов пока нет',
      order: 'Заказ #{id}',
      items: 'Товаров: {count}'
    },
    favorites: {
      empty: 'Нет избранных товаров'
    },
    addresses: {
      title: 'Адреса',
      subtitle: 'Сохраненные адреса доставки',
      add: 'Добавить',
      empty: 'Адресов пока нет',
      remove: 'Удалить'
    },
    payment: {
      title: 'Способы оплаты',
      subtitle: 'Управление банковскими картами',
      empty: 'Карт пока нет',
      emptyText: 'Добавьте карту для быстрой оплаты',
      add: 'Добавить карту'
    },
    settings: {
      title: 'Настройки',
      subtitle: 'Персонализация аккаунта',
      emailNotifications: 'Email уведомления',
      emailNotificationsText: 'Получать новости и обновления'
    }
  },
  orderStatus: {
    PENDING: 'В обработке',
    PAID: 'Оплачен',
    DELIVERED: 'Доставлен'
  },
  auth: {
    login: {
      title: 'Вход',
      loading: 'Вход...',
      submit: 'Войти',
      noAccount: 'Нет аккаунта?',
      register: 'Зарегистрироваться',
      error: 'Ошибка входа'
    },
    fields: {
      email: 'Email',
      password: 'Пароль',
      name: 'Имя',
      code: 'Введите код'
    },
    demo: {
      title: 'Демо-доступ',
      customer: 'Покупатель',
      admin: 'Админ (только просмотр)',
      password: 'Пароль для обоих',
      loginCustomer: 'Войти как покупатель',
      loginAdmin: 'Войти как админ'
    },
    register: {
      title: 'Регистрация',
      demoNote: 'На демо-сервере письма с кодом подтверждения не приходят: бесплатный хостинг блокирует отправку почты. Чтобы посмотреть магазин, войдите через Google или',
      demoNoteLink: 'демо-аккаунт',
      creating: 'Создание...',
      submit: 'Создать аккаунт',
      confirmTitle: 'Подтверждение',
      codeSent: 'Код отправлен на {email}',
      confirm: 'Подтвердить',
      resendIn: 'Повторно через {seconds} сек',
      resend: 'Отправить снова',
      haveAccount: 'Уже есть аккаунт?',
      login: 'Войти',
      minPassword: 'Минимум 6 символов',
      codeResent: 'Код отправлен повторно 📩',
      checkEmail: 'Проверьте почту 📩',
      error: 'Ошибка',
      sendError: 'Ошибка отправки'
    },
    errors: {
      userNotFound: 'Пользователь не найден',
      invalidPassword: 'Неверный пароль',
      useGoogle: 'Этот аккаунт создан через Google — войдите через Google',
      verifyEmail: 'Подтвердите почту',
      invalidEmail: 'Некорректный email',
      userExists: 'Пользователь уже существует',
      invalidCode: 'Неверный код'
    }
  },
  faq: {
    title: 'Часто задаваемые вопросы',
    notFound: 'Не нашли ответ?',
    contactUs: 'Свяжитесь с нами',
    items: {
      order: {
        q: 'Как оформить заказ?',
        a: 'Выберите товар, добавьте его в корзину и перейдите к оформлению.'
      },
      payment: {
        q: 'Какие способы оплаты доступны?',
        a: 'Мы принимаем банковские карты, Apple Pay и Google Pay.'
      },
      delivery: {
        q: 'Сколько стоит доставка?',
        a: 'Стоимость зависит от региона.'
      }
    }
  },
  contacts: {
    title: 'Контакты',
    getInTouch: 'Свяжитесь с нами',
    phone: '📞 Телефон',
    email: '✉ Email',
    address: '📍 Адрес',
    city: 'Москва',
    writeUs: 'Напишите нам',
    namePlaceholder: 'Ваше имя',
    messagePlaceholder: 'Сообщение...',
    send: 'Отправить сообщение'
  },
  delivery: {
    title: 'Доставка',
    packTitle: 'Упаковка',
    packText: 'Надежная упаковка каждого заказа',
    shipTitle: 'Доставка',
    shipText: 'По всей России',
    receiveTitle: 'Получение',
    receiveText: 'Удобный способ получения',
    methodsTitle: 'Способы доставки',
    courier: 'Курьерская доставка',
    courierPrice: 'Москва и СПб — {price}',
    freeFrom: 'Бесплатно от {price}',
    courierTime: 'Срок: 1–2 рабочих дня',
    post: 'Почта России',
    postPrice: 'По всей России — от {price}',
    postTime: 'Срок: 5–14 рабочих дней',
    pickup: 'Пункты выдачи',
    pickupPrice: 'СДЭК, Boxberry — от {price}',
    pickupTime: 'Срок: 2–5 рабочих дней',
    termsTitle: 'Условия доставки',
    termFree: '• Бесплатная доставка от {price}',
    termCod: '• Оплата при получении доступна',
    termFitting: '• Возможность примерки',
    termSms: '• SMS-уведомления',
    termSameDay: '• Доставка в день заказа (до 12:00)',
    internationalTitle: 'Международная доставка',
    internationalText: 'Доставка в страны СНГ и Европы рассчитывается индивидуально.'
  },
  returns: {
    title: 'Возврат и обмен',
    days: '30 дней на возврат',
    daysText: 'Вы можете вернуть товар в течение 30 дней',
    conditions: 'Условия возврата',
    unused: 'Товар не был в использовании',
    unusedText: 'Сохранены все ярлыки и заводская упаковка',
    condition: 'Товарный вид сохранен',
    conditionText: 'Отсутствуют следы носки и повреждения',
    receipt: 'Наличие чека',
    receiptText: 'Подойдет чек или номер заказа'
  },
  admin: {
    title: 'Панель управления',
    nav: {
      overview: 'Обзор',
      market: 'Рынок',
      orders: 'Заказы',
      customers: 'Клиенты',
      geography: 'География',
      analytics: 'Аналитика',
      products: 'Товары',
      settings: 'Настройки'
    },
    period: {
      '7d': '7 дней',
      '30d': '30 дней',
      '90d': '90 дней'
    },
    region: {
      all: 'Все регионы',
      minsk: 'Минск',
      brest: 'Брест',
      vitebsk: 'Витебск',
      gomel: 'Гомель',
      grodno: 'Гродно',
      mogilev: 'Могилёв'
    },
    reset: 'Сбросить',
    stats: {
      revenue: 'Выручка',
      orders: 'Заказы',
      users: 'Пользователи',
      visits: 'Посещения',
      productViews: 'Просмотры товаров',
      addedToCart: 'Добавлено в корзину',
      ordersPlaced: 'Оформлено заказов'
    },
    noOrders: 'Заказов пока нет',
    noData: 'Данных пока нет',
    sold: 'Продано: {count}',
    orders: {
      title: 'Заказы',
      all: 'Все',
      id: 'ID: {id}',
      table: {
        id: 'ID',
        user: 'Покупатель',
        total: 'Сумма',
        status: 'Статус',
        date: 'Дата'
      },
      details: 'Детали заказа',
      name: 'Имя:',
      phone: 'Телефон:',
      address: 'Адрес:',
      payment: 'Оплата:',
      comment: 'Комментарий:',
      items: 'Товары',
      size: 'Размер: {size}',
      quantity: 'Количество: {count}',
      prev: '← Назад',
      next: 'Вперёд →'
    },
    dashboard: {
      loading: 'Загрузка панели...',
      revenueByDay: 'Выручка по дням',
      ordersByDay: 'Заказы по дням',
      popular: 'Популярные товары',
      recent: 'Последние заказы'
    },
    events: {
      pageView: 'Просмотры страниц',
      productView: 'Просмотры товаров',
      addToCart: 'Добавления в корзину',
      orders: 'Заказы'
    },
    market: {
      topCategories: 'Топ категорий',
      conversion: 'Конверсия',
      productToCart: 'Товар → Корзина',
      cartToOrder: 'Корзина → Заказ',
      aov: 'Средний чек',
      topSizes: 'Топ размеров'
    },
    customers: {
      recent: 'Последние регистрации',
      ip: 'IP: {ip}',
      mostActive: 'Самые активные',
      activity: 'Активность: {count}',
      orders: 'Заказы: {count}',
      totalSpent: 'Потрачено: {sum}',
      browsers: 'Браузеры покупателей',
      chrome: 'Пользователи Chrome: {count}',
      mobile: 'Мобильные пользователи: {count}'
    },
    geo: {
      browsers: 'Браузеры',
      devices: 'Устройства',
      os: 'Операционные системы'
    },
    analytics: {
      loading: 'Загрузка аналитики...',
      funnel: 'Воронка',
      visitsByHour: 'Посещения по часам',
      revenue: 'Выручка',
      timeline: 'Лента активности',
      heatmap: 'Популярные страницы',
      guest: 'Гость',
      action: {
        PAGE_VIEW: 'открыл страницу',
        PRODUCT_VIEW: 'посмотрел товар',
        ADD_TO_CART: 'добавил в корзину',
        ORDER_CREATED: 'оформил заказ'
      }
    },
    products: {
      loading: 'Загрузка...',
      create: 'Новый товар',
      title: 'Название',
      selectCategory: 'Выберите категорию',
      description: 'Описание',
      discount: 'Скидка %',
      variant: 'Вариант {n}',
      size: 'Размер',
      color: 'Цвет',
      price: 'Цена',
      stock: 'Остаток',
      addVariant: '+ Вариант',
      createButton: 'Создать',
      list: 'Товары',
      discountValue: 'Скидка: {percent}%',
      delete: 'Удалить',
      stockValue: 'Остаток: {count}',
      error: 'Не удалось выполнить действие'
    },
    demo: {
      banner: 'Демо-режим: вы можете смотреть всё, но изменения не сохраняются.',
      readOnlyError: 'Демо-режим: изменения отключены'
    },
    sidebarTitle: 'Админка'
  },
  paymentMethod: {
    CARD: 'Карта',
    CASH: 'Наличные'
  }
}
