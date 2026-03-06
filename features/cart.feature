Feature: Cart management
  As an authenticated customer
  I want to add products to my cart
  So that I can review my selections before checkout

  Scenario: Add one product to cart and view it in cart
    Given I am logged in as "standard_user" with password "secret_sauce"
    When I add product "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
    When I open the shopping cart
    Then I should see product "Sauce Labs Backpack" in the cart

