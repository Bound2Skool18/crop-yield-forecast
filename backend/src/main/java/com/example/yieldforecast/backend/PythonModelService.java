package com.example.yieldforecast.backend;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.nio.file.Paths;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

@Service
public class PythonModelService {
    private final Path script = Paths.get("src/main/resources/models/predict.py");

    public double predict(YieldRequest req) throws IOException, InterruptedException {
        String inputJson = new ObjectMapper().writeValueAsString(req);
        
        ProcessBuilder pb = new ProcessBuilder(
    "python3",
    "ml/models/predict.py"
);
pb.directory(new File("../"));
        Process proc = pb.start();

        try (BufferedWriter w = new BufferedWriter(new OutputStreamWriter(proc.getOutputStream()))) {
            w.write(inputJson);
        }

        String outputJson = new String(proc.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        int exit = proc.waitFor();
        if (exit != 0) throw new RuntimeException("Python script failed");

        JsonNode node = new ObjectMapper().readTree(outputJson);
        return node.get("predictedYield").asDouble();
    }
}