package com.assignmate.app;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.*;
import java.nio.file.*;

@RestController
@RequestMapping("/api/upload")
public class AssignmentUploadController {

    private final AssignmentRepository repo;

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    public AssignmentUploadController(AssignmentRepository repo) {
        this.repo = repo;
    }

    @PostMapping(consumes = "multipart/form-data")
    public Assignment upload(
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("file") MultipartFile file) throws IOException {

        // Ensure upload folder exists
        Files.createDirectories(Paths.get(uploadDir));

        String savedName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(uploadDir).resolve(savedName);

        // Save file to disk
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        // Save metadata in database
        Assignment a = new Assignment();
        a.setTitle(title);
        a.setDescription(description);
        a.setFileName(savedName);
        a.setFileType(file.getContentType());

        return repo.save(a);
    }
}