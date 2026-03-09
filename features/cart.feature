Feature: Gestion del carrito
  Como cliente autenticado
  Quiero agregar productos a mi carrito
  Para revisar mi seleccion antes del checkout

  Scenario: Agregar un producto al carrito y visualizarlo
    Given inicio sesion como "standard_user" con contrasena "secret_sauce"
    When agrego el producto "Sauce Labs Backpack" al carrito
    Then el indicador del carrito debe mostrar "1"
    When abro el carrito de compras
    Then debo ver el producto "Sauce Labs Backpack" en el carrito
