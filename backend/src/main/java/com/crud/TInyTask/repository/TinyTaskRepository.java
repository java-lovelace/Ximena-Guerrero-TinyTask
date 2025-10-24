package com.crud.TInyTask.repository;


import com.crud.TInyTask.model.TinyTask;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.HashMap;

@Repository
public class TinyTaskRepository {
    private HashMap<Integer, TinyTask> tinyTaskHashMap = new HashMap<>();
    private int nextId = 1;

    public TinyTaskRepository() {
        tinyTaskHashMap.put(nextId, new TinyTask(nextId++, "Task 1", false));
        tinyTaskHashMap.put(nextId, new TinyTask(nextId++, "Task 2", true));
        tinyTaskHashMap.put(nextId, new TinyTask(nextId++, "Task 3", false));
    }

    public TinyTask save(TinyTask tinyTask) {
        if (tinyTask.getId() == 0) {
            tinyTask.setId(nextId++);
        }
        tinyTaskHashMap.put(tinyTask.getId(), tinyTask);
        return tinyTask;
    }

    public TinyTask findById(int id) {
        return tinyTaskHashMap.get(id);
    }

    public ArrayList<TinyTask> findAll() {
        return new ArrayList<>(tinyTaskHashMap.values());
    }

    public void deleteById(int id) {
        tinyTaskHashMap.remove(id);
    }

}
