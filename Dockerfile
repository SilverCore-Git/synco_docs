# Site de documentation Synco : deux builds VitePress statiques servis par nginx.
#   /        doc stable (celle de la dernière app publiée, stable.json)
#   /next/   aperçu (main)
# site-dist/ est assemblé par scripts/build-site.mjs avant `docker build`.
FROM nginx:alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY site-dist/ /usr/share/nginx/html/
EXPOSE 80
