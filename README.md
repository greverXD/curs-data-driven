# curs-data-driven
A fully functional online store with an analytics system, authorization, admin panel, and geographic analytics.
User: View product catalog
Product detail page
Filtering and search
Cart
Checkout
Order tracking
Email authorization
Google OAuth authorization

Admin: Product management
Order management
User management
Inventory management
View real-time analytics

Analytics: Every user step is collected: PAGE_VIEW, PRODUCT_VIEW, ADD_TO_CART, ORDER_CREATED
Because of this, the following is built in the admin panel: Sales funnel
User conversion
Popular products
Popular categories
Device analytics
Browser analytics
Geographical analytics

Redis(Cache aside ,ttl):product:id,popular_products,new_products,sale_products,analytics_dashboard
Image storage is implemented in
Cloudinary

I implemented this in the project
Front: vue, ts, pinia, tailwind, i18n
Back: node js, express, ts, prisma, postgresql, redis, jwt, google auth, nodemailer
Infrastructure: render, railway redis, neon, cloudinary

https://darling-rugelach-9a5a9a.netlify.app/
