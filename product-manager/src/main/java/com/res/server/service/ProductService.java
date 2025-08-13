package com.res.server.service;

import com.res.server.data.Product;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class ProductService {

    private List<Product> productList = new ArrayList<>();

    public ProductService() {
        productList
                .add(
                        Product.builder()
                                .id(UUID.randomUUID().toString())
                                .name("Product 1")
                                .description("Product 1 description")
                                .price(100.0)
                                .build()
                );
    }

    public Product addProduct(Product product) {
        product.setId(UUID.randomUUID().toString());
        productList.add(product);
        return product;
    }

    public List<Product> getAllProducts() {
        return productList;
    }

    public void deleteProduct(String id) {
        productList.removeIf(product -> product.getId().equals(id));
    }


}
