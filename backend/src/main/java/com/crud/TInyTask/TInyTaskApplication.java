package com.crud.TInyTask;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration; // Importante
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration; // Importante

// Agrega las anotaciones 'exclude'
@SpringBootApplication(exclude = {DataSourceAutoConfiguration.class, HibernateJpaAutoConfiguration.class})
public class TInyTaskApplication {

    public static void main(String[] args) {
        SpringApplication.run(TInyTaskApplication.class, args);
    }
}