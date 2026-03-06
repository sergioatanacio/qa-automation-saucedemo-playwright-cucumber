Feature: User authentication on Sauce Demo
  As a Sauce Demo customer
  I want to authenticate with my account
  So that I can access product inventory

  Scenario: Login with valid credentials
    Given I am on the Sauce Demo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page

  Scenario: Login with invalid credentials
    Given I am on the Sauce Demo login page
    When I login with username "standard_user" and password "invalid_password"
    Then I should see login error "Epic sadface: Username and password do not match any user in this service"

  Scenario: Login with a locked user
    Given I am on the Sauce Demo login page
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see login error "Epic sadface: Sorry, this user has been locked out."

