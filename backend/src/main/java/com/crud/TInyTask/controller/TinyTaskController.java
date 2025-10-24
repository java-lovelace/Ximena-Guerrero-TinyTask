package com.crud.TInyTask.controller;


import com.crud.TInyTask.model.TinyTask;
import com.crud.TInyTask.service.TinyTaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;

@RestController
@RequestMapping("/tasks")
public class TinyTaskController {

    @Autowired
    private TinyTaskService tinyTaskService;

    @GetMapping
    public ArrayList<TinyTask> getAllTasks() {
        return tinyTaskService.findAll();
    }

    @GetMapping("/{id}")
    public TinyTask getTaskById(@PathVariable int id) {
        return tinyTaskService.findById(id);
    }

    @PostMapping
    public TinyTask createTask(@RequestBody TinyTask tinyTask) {
        return tinyTaskService.save(tinyTask);
    }

    @PutMapping("/{id}")
    public TinyTask updateTask(@PathVariable int id, @RequestBody TinyTask tinyTask) {
        tinyTask.setId(id);
        return tinyTaskService.save(tinyTask);
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable int id) {
        tinyTaskService.deleteById(id);
    }
}


