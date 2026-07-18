from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.database import (
    get_products,
    add_product,
    delete_product_db,
    update_product_db,
    get_categories,
    add_category,
    get_suppliers,
    add_supplier,
    get_purchases,
    add_purchase,
    get_sales,
    add_sale,
    verify_admin,
)

class Product(BaseModel):
    name: str
    quantity: int
    price: float


class Category(BaseModel):
    name: str


class Supplier(BaseModel):
    name: str
    contact: str
    email: str


class Purchase(BaseModel):
    product_id: int
    supplier_id: int
    quantity: int
    purchase_price: float


class Sale(BaseModel):
    product_id: int
    quantity: int
    selling_price: float


class Login(BaseModel):
    username: str
    password: str   


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5174",
    "https://inventory-stock-management-system-eta.vercel.app",],

    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Inventory API Running"}


@app.get("/products")
def read_products():
    return get_products()


@app.post("/products")
def create_product(product: Product):
    add_product(product.name, product.quantity, product.price)
    return {"message": "Product added successfully"}


@app.delete("/products/{id}")
def delete_product(id: int):
    delete_product_db(id)
    return {"message": "Product deleted successfully"}


@app.put("/products/{id}")
def update_product(id: int, product: Product):
    update_product_db(
        id,
        product.name,
        product.quantity,
        product.price,
    )
    return {"message": "Product updated successfully"}


@app.get("/categories")
def read_categories():
    return get_categories()


@app.post("/categories")
def create_category(category: Category):
    add_category(category.name)
    return {"message": "Category added successfully"}
@app.get("/suppliers")
def read_suppliers():
    return get_suppliers()


@app.post("/suppliers")
def create_supplier(supplier: Supplier):
    add_supplier(
        supplier.name,
        supplier.contact,
        supplier.email,
    )
    return {"message": "Supplier added successfully"}


@app.get("/purchases")
def read_purchases():
    return get_purchases()


@app.post("/purchases")
def create_purchase(purchase: Purchase):
    add_purchase(
        purchase.product_id,
        purchase.supplier_id,
        purchase.quantity,
        purchase.purchase_price,
    )
    return {"message": "Purchase added successfully"}


@app.get("/sales")
def read_sales():
    return get_sales()


@app.post("/sales")
def create_sale(sale: Sale):
    add_sale(
        sale.product_id,
        sale.quantity,
        sale.selling_price,
    )
    return {"message": "Sale added successfully"}    
@app.post("/login")

def login(login: Login):
    user = verify_admin(
        login.username,
        login.password,
    )

    if user:
        return {
            "success": True,
            "message": "Login Successful",
            "username": user["username"],
        }

    return {
        "success": False,
        "message": "Invalid Username or Password",
    }    