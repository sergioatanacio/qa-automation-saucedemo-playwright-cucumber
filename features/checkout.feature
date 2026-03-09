Feature: Flujo de checkout
  Como cliente autenticado
  Quiero completar mi compra
  Para confirmar mi pedido

  Scenario: Completar el checkout correctamente
    Given inicio sesion como "standard_user" con contrasena "secret_sauce"
    And agrego el producto "Sauce Labs Backpack" al carrito
    And abro el carrito de compras
    When continúo al checkout
    And ingreso los datos del checkout nombre "QA" apellido "Automation" codigoPostal "110111"
    And finalizo la compra
    Then debo ver el titulo de confirmacion del checkout "Thank you for your order!"
