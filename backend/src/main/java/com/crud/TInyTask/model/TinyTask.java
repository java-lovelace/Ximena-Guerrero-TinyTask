package com.crud.TInyTask.model;

import lombok.Data; // Incluye Getters, Setters, ToString, EqualsAndHashCode
import lombok.AllArgsConstructor; // Incluye constructor con todos los argumentos

@Data
@AllArgsConstructor
public class TinyTask {
    private int id;
    private String title;
    private boolean done;
}


