# Site de documentation Synco : deux builds VitePress statiques servis par nginx.
#   /        doc stable (celle de la dernière app publiée, tag app/v*)
#   /next/   aperçu (main)
# site-dist/ est assemblé par .github/workflows/site.yml (ou à la main, voir README) avant `docker build`.
FROM nginx:alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY site-dist/ /usr/share/nginx/html/
EXPOSE 80
