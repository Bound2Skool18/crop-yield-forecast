package com.example.yieldforecast.backend;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/yield-forecast")
public class YieldForecastController {
    private final PythonModelService model;

    public YieldForecastController(PythonModelService model) {
        this.model = model;
    }

    @PostMapping
public YieldResponse forecast(@RequestBody YieldRequest req) {
    try {
        System.out.println("⭐ YieldForecastController invoked");
        double prediction = model.predict(req);
        return new YieldResponse(prediction);
    } catch (Exception e) {
        e.printStackTrace();
        e.printStackTrace();
    throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage(), e);
    }
}
}