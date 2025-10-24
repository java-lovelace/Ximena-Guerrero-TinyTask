package com.crud.TInyTask.service;

import org.springframework.stereotype.Service;
import com.crud.TInyTask.model.TinyTask;
import com.crud.TInyTask.repository.TinyTaskRepository;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.ArrayList;

@Service
public class TinyTaskService {

    @Autowired
    private TinyTaskRepository tinyTaskRepository;

    public TinyTask save(TinyTask tinyTask) {
        return tinyTaskRepository.save(tinyTask);
    }
    public TinyTask findById(int id) {
        return tinyTaskRepository.findById(id);
    }
    public ArrayList<TinyTask> findAll() {
        return tinyTaskRepository.findAll();
    }
    public void deleteById(int id) {
        tinyTaskRepository.deleteById(id);
    }
}
