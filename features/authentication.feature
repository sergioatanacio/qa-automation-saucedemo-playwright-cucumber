Feature: Autenticacion de usuarios en Sauce Demo
  Como cliente de Sauce Demo
  Quiero autenticarme con mi cuenta
  Para poder acceder al inventario de productos

  Scenario: Inicio de sesion con credenciales validas
    Given estoy en la pagina de login de Sauce Demo
    When inicio sesion con usuario "standard_user" y contrasena "secret_sauce"
    Then debo ser redirigido a la pagina de productos

  Scenario: Inicio de sesion con credenciales invalidas
    Given estoy en la pagina de login de Sauce Demo
    When inicio sesion con usuario "standard_user" y contrasena "invalid_password"
    Then debo ver el error de login "Epic sadface: Username and password do not match any user in this service"

  Scenario: Inicio de sesion con un usuario bloqueado
    Given estoy en la pagina de login de Sauce Demo
    When inicio sesion con usuario "locked_out_user" y contrasena "secret_sauce"
    Then debo ver el error de login "Epic sadface: Sorry, this user has been locked out."
