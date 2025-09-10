from django.urls import path
from . import views

urlpatterns = [
    path("products/", views.Products, name="products"),
    path("product_detail/<slug:slug>", views.DetailProducts, name= 'product_detail'),
    path("add_item/", views.AddItem, name = "add_item"),
    path("product_in_cart/", views.product_in_card, name="product_in_cart"),
    path("get_cart_state", views.get_cart_state, name = "get_cart_state")
]
