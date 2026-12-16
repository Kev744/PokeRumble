FROM php:8.0-cli
RUN apt-get update && apt-get install -y libicu-dev
RUN docker-php-ext-install intl
WORKDIR /app
COPY . /app
EXPOSE 80
CMD ["php", "-S", "0.0.0.0:80"]