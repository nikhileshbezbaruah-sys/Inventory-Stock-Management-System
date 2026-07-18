from sqlalchemy import create_engine, text

DATABASE_URL = "mysql+pymysql://root:Mysql%40123pass@localhost/inventory_db"

engine = create_engine(DATABASE_URL)


def get_products():
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM products")
        )
        return [dict(row._mapping) for row in result]


def add_product(name, quantity, price):
    with engine.connect() as connection:
        connection.execute(
            text("""
                INSERT INTO products(name, quantity, price)
                VALUES(:name, :quantity, :price)
            """),
            {
                "name": name,
                "quantity": quantity,
                "price": price,
            },
        )
        connection.commit()


def delete_product_db(id):
    with engine.connect() as connection:
        connection.execute(
            text("DELETE FROM products WHERE id=:id"),
            {"id": id},
        )
        connection.commit()


def update_product_db(id, name, quantity, price):
    with engine.connect() as connection:
        connection.execute(
            text("""
                UPDATE products
                SET
                    name=:name,
                    quantity=:quantity,
                    price=:price
                WHERE id=:id
            """),
            {
                "id": id,
                "name": name,
                "quantity": quantity,
                "price": price,
            },
        )
        connection.commit()


def get_categories():
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM categories")
        )
        return [dict(row._mapping) for row in result]


def add_category(name):
    with engine.connect() as connection:
        connection.execute(
            text("""
                INSERT INTO categories(name)
                VALUES(:name)
            """),
            {
                "name": name,
            },
        )
        connection.commit()


def get_suppliers():
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT * FROM suppliers")
        )
        return [dict(row._mapping) for row in result]


def add_supplier(name, contact, email):
    with engine.connect() as connection:
        connection.execute(
            text("""
                INSERT INTO suppliers(name, contact, email)
                VALUES(:name, :contact, :email)
            """),
            {
                "name": name,
                "contact": contact,
                "email": email,
            },
        )
        connection.commit()


def get_purchases():
    with engine.connect() as connection:
        result = connection.execute(
            text("""
                SELECT
                    purchases.id,
                    products.name AS product_name,
                    suppliers.name AS supplier_name,
                    purchases.quantity,
                    purchases.purchase_price,
                    purchases.purchase_date
                FROM purchases
                JOIN products
                    ON purchases.product_id = products.id
                JOIN suppliers
                    ON purchases.supplier_id = suppliers.id
                ORDER BY purchases.id DESC
            """)
        )

        return [dict(row._mapping) for row in result]


def add_purchase(product_id, supplier_id, quantity, purchase_price):
    with engine.begin() as connection:

        connection.execute(
            text("""
                INSERT INTO purchases
                (product_id, supplier_id, quantity, purchase_price)
                VALUES
                (:product_id, :supplier_id, :quantity, :purchase_price)
            """),
            {
                "product_id": product_id,
                "supplier_id": supplier_id,
                "quantity": quantity,
                "purchase_price": purchase_price,
            },
        )

        connection.execute(
            text("""
                UPDATE products
                SET quantity = quantity + :quantity
                WHERE id = :product_id
            """),
            {
                "quantity": quantity,
                "product_id": product_id,
            },
        )
def get_sales():
    with engine.connect() as connection:
        result = connection.execute(
            text("""
                SELECT
                    sales.id,
                    products.name AS product_name,
                    sales.quantity,
                    sales.selling_price,
                    sales.sale_date
                FROM sales
                JOIN products
                    ON sales.product_id = products.id
                ORDER BY sales.id DESC
            """)
        )

        return [dict(row._mapping) for row in result]


def add_sale(product_id, quantity, selling_price):
    with engine.begin() as connection:

        stock = connection.execute(
            text("""
                SELECT quantity
                FROM products
                WHERE id = :product_id
            """),
            {
                "product_id": product_id,
            },
        ).scalar()

        if stock is None:
            raise Exception("Product not found")

        if quantity > stock:
            raise Exception("Insufficient stock")

        connection.execute(
            text("""
                INSERT INTO sales
                (product_id, quantity, selling_price)
                VALUES
                (:product_id, :quantity, :selling_price)
            """),
            {
                "product_id": product_id,
                "quantity": quantity,
                "selling_price": selling_price,
            },
        )

        connection.execute(
            text("""
                UPDATE products
                SET quantity = quantity - :quantity
                WHERE id = :product_id
            """),
            {
                "quantity": quantity,
                "product_id": product_id,
            },
        )  
def verify_admin(username, password):
    with engine.connect() as connection:
        result = connection.execute(
            text("""
                SELECT id, username
                FROM users
                WHERE username=:username
                AND password=:password
            """),
            {
                "username": username,
                "password": password,
            },
        ).fetchone()

        if result:
            return dict(result._mapping)

        return None              