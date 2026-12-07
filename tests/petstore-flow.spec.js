import { test, expect } from "@playwright/test";

import pet from "../data/json/pet.json";
import user from "../data/json/user.json";
import order from "../data/json/order.json";

test.describe.serial("PetStore - Sales Flow", () => {
  // 1 - Create Crookshanks
  test("Create Crookshanks", async ({ request }) => {
    const response = await request.post("pet", {
      data: pet,
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(pet.id);
    expect(responseBody.name).toBe(pet.name);
    expect(responseBody.status).toBe(pet.status);

    expect(responseBody.category.id).toBe(pet.category.id);
    expect(responseBody.category.name).toBe(pet.category.name);

    expect(responseBody.photoUrls).toEqual(pet.photoUrls);
    expect(responseBody.tags).toEqual(pet.tags);
  });

  // 2 - Register Hermione Granger

  test("Register Hermione Granger", async ({ request }) => {
    const response = await request.post("user", {
      data: user,
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.code).toBe(200);
    expect(responseBody.message).toBe(String(user.id));
  });

  // 3 - Create an order for Crookshanks
  test("Create an order for Crookshanks", async ({ request }) => {
    const response = await request.post("store/order", {
      data: order,
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(order.id);
    expect(responseBody.petId).toBe(pet.id);
    expect(responseBody.quantity).toBe(order.quantity);
    expect(responseBody.status).toBe(order.status);
    expect(responseBody.complete).toBe(order.complete);
  });

  // 4 - Check Crookshanks status after sale
  test("Check Crookshanks status after sale", async ({ request }) => {
    const response = await request.get(`pet/${pet.id}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(pet.id);
    expect(responseBody.name).toBe(pet.name);

    console.log("Crookshanks status after sale:", responseBody.status);
  });

  // 5 - Check Crookshanks order
  test("Check Crookshanks order", async ({ request }) => {
    const response = await request.get(`store/order/${order.id}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(order.id);
    expect(responseBody.petId).toBe(pet.id);
    expect(responseBody.quantity).toBe(order.quantity);
    expect(responseBody.status).toBe(order.status);
    expect(responseBody.complete).toBe(order.complete);

    console.log("Order details:", responseBody);
  });

  // 6 - Check Hermione Granger
  test("Check Hermione Granger", async ({ request }) => {
    const response = await request.get(`user/${user.username}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.username).toBe(user.username);
    expect(responseBody.firstName).toBe(user.firstName);
    expect(responseBody.lastName).toBe(user.lastName);
  });
});
