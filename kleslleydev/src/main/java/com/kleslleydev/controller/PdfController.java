package com.kleslleydev.controller;

import com.kleslleydev.entity.Pdf;
import com.kleslleydev.repository.PdfRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pdfs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")

public class PdfController {

    private final PdfRepository repository;

    @GetMapping
    public List<Pdf> listar() {
        return repository.findAll();
    }

    @PostMapping
    public Pdf salvar(@RequestBody Pdf pdf) {
        return repository.save(pdf);
    }
}