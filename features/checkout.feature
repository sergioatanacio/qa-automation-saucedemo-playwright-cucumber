Feature: Checkout flow
  As an authenticated customer
  I want to complete my purchase
  So that I can confirm my order

  Scenario: Complete checkout successfully
    Given I am logged in as "standard_user" with password "secret_sauce"
    And I add product "Sauce Labs Backpack" to the cart
    And I open the shopping cart
    When I proceed to checkout
    And I provide checkout information firstName "QA" lastName "Automation" zipCode "110111"
    And I finish the purchase
    Then I should see checkout confirmation title "Thank you for your order!"

