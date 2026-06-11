import { menuArray } from "./data.js"
import { UUID } from "uuidjs";

const menuItemsContainer = document.querySelector('#menu-items')
const orderItemsContainer = document.querySelector('#order-items')
const modal = document.querySelector('#modal')
const form = document.querySelector('#order-form')
let orderedItems = []

document.addEventListener("click", (e) => {
    if (e.target.dataset.id) {
        handleOrder(e.target.dataset.id)
    } else if (e.target.dataset.removeId) {
        handleRemoveOrder(e.target.dataset.removeId)
    } else if (e.target.id === 'complete-order-btn') {
        modal.classList.toggle('hidden')
    }
})

form.addEventListener('submit', (e) => {
    e.preventDefault()
    modal.classList.toggle('hidden')
    
    const data = new FormData(e.target);
    document.getElementById('order-confirmation').innerHTML = `
        <h2>Thanks, ${data.get('name')}! Your order is on the way</h2>
    `
    document.getElementById('order-confirmation').classList.toggle('hidden')
    orderedItems = []
    renderOrderItems()
})

function handleRemoveOrder(removeId) {
    orderedItems = orderedItems.filter(item => item.removeId !== removeId)
    renderOrderItems()
}

function handleOrder(itemId) {
    let orderedItem = menuArray.find(item => item.id === Number(itemId))
    orderedItem = JSON.parse(JSON.stringify(orderedItem)) // Deep copy ordered item to avoid referencing the same element
    orderedItem.removeId = UUID.generate()
    orderedItems.push(orderedItem)
    renderOrderItems()
}

function getOrderItemsHtml() {
    return orderedItems.map(item =>
        `
        <div class="order-item flex">
            <h3>${item.name}</h3>
            <button class="remove-btn" data-remove-id="${item.removeId}">Remove</button>
            <p class="order-item-price">$${item.price}</p>
        </div>
        `
    ).join('')
}

function renderOrderItems() {
    document.getElementById('order-details').classList.toggle('hidden', orderedItems.length === 0) // If the number of ordered items is greater than 0, toggle 'hidden' class from order details section
    orderItemsContainer.innerHTML = getOrderItemsHtml()
    document.getElementById('order-total').textContent = '$' + orderedItems.reduce((total, currentItem) => total += currentItem.price, 0)
}


function getMenuHtml(menuArray) {
    const menuHtml =  menuArray.map(menuItem => 
        `
            <section class="menu-item-card">
                <div class="menu-item-icon">${menuItem.emoji}</div>
                <div class="menu-item-details">
                    <h2>${menuItem.name}</h2>
                    <p>${menuItem.ingredients}</p>
                    <p>$${menuItem.price}</p>
                </div>
                <button class="menu-item-add-button" data-id="${menuItem.id}">+</button>
            </section>
        `
    ).join('')
    
    return menuHtml
}

function renderMenuItems() {
    menuItemsContainer.innerHTML = getMenuHtml(menuArray)
}

renderMenuItems()

// Menu item card:
// <section class="menu-item-card">
//     <div class="menu-item-icon">🍕</div>
//     <div class="menu-item-details">
//         <h2>Pizza</h2>
//         <p>pepperoni,mushrom,mozarella</p>
//         <p>$14</p>
//     </div>
//     <button class="menu-item-add-button">+</button>
// </section>

// Order item:
// <div class="order-item flex">
//     <h3>Pizza</h3>
//     <button class="remove-btn">Remove</button>
//     <p class="order-item-price">$14</p>
// </div>

// Order total:
// <div class="order-total flex">
//     <h3>Total Price:</h3>
//     <p class="order-item-price" id="total-price">$14</p>
// </div>
// <button class="complete-order-btn">Complete order</button>