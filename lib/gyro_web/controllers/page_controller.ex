defmodule GyroWeb.PageController do
  use GyroWeb, :controller

  def home(conn, _params) do
    render(conn, :home)
  end
end
