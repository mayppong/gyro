# Hex is currently broken for OTP version 26.2.2 and 26.2.3
# using hexpm version in stead as we can choose specific version of OTP.
#FROM elixir:1.16-alpine
FROM hexpm/elixir:1.18.6-erlang-27.3.4.20-alpine-3.21.9

RUN apk --update add bash openssl nodejs npm inotify-tools git \
  rm -rf /var/cache/apk/*

WORKDIR /gyro
ADD . /gyro

RUN mix local.hex --force \
  && mix local.rebar --force \
  && mix deps.get
