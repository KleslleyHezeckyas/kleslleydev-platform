# KleslleyDev Platform

A futuristic platform built to help beginners start their programming journey through free PDF materials, clean design, and accessible learning content.

---

## About The Project

KleslleyDev Platform was created with one goal:

Help people who are starting from zero in programming.

Learning programming can be confusing at the beginning.
Too many tutorials.
Too much information.
No direction.

This platform was built to simplify that process by providing organized PDF materials, practical content, and a modern experience for developers who want to evolve.

The project combines a futuristic frontend with a powerful Java backend architecture.

---

## Features

- PDF download platform
- REST API with Spring Boot
- Futuristic Netflix-style UI
- Dark mode interface
- PostgreSQL database integration
- Responsive layout
- Neon blue and purple design
- Mobile friendly

---

## Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- PostgreSQL
- Maven
- Lombok

### Frontend
- HTML5
- CSS3
- JavaScript

### Tools
- VS Code
- Postman
- Git
- GitHub

---

## Project Structure

```bash
src/main/java/com/kleslleydev

├── controller
├── entity
├── repository
├── service
├── config
```

---

## API Endpoints

### Get all PDFs

```http
GET /pdfs
```

### Create PDF

```http
POST /pdfs
```

Example JSON:

```json
{
  "titulo": "Java Complete Guide",
  "descricao": "Programming PDF for beginners",
  "categoria": "Programming",
  "urlDownload": "https://example.com/pdf",
  "imagemCapa": "https://example.com/image.png"
}
```

---

## Database Configuration

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/kleslleydev
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}
```

---

## Running The Project

### Clone repository

```bash
git clone https://github.com/YOUR_USERNAME/kleslleydev-platform.git
```

### Enter project folder

```bash
cd kleslleydev-platform
```

### Run backend

```bash
mvn spring-boot:run
```

### Open frontend

Open `index.html` with Live Server.

---

## Future Improvements

- PDF upload system
- Admin dashboard
- Authentication system
- Search functionality
- Categories filter
- React frontend
- Cloud deployment
- Analytics dashboard

---

## Author

Developed by Kleslley.

"Transforming beginners into future developers."

---

## License

This project is licensed under the MIT License.
