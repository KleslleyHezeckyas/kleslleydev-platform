package com.kleslleydev.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "pdfs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pdf {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String titulo;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    private String categoria;

    @Column(name = "url_download")
    private String urlDownload;

    @Column(name = "imagem_capa")
    private String imagemCapa;
}