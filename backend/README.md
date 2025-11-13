# CRM Backend - Spring Boot

## Prerequisites
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

## Setup

1. Create MySQL database:
```sql
CREATE DATABASE crm_db;
```

2. Update database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

3. Build and run:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on http://localhost:8080

## API Endpoints

- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer
