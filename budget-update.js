// Enhanced Budget Features - Add this to your existing grad-finance-fixed.html

// Add these functions to your existing JavaScript:

function addCustomCategory() {
    const categoryName = document.getElementById('newCategoryName').value.trim();
    const categoryIcon = document.getElementById('newCategoryIcon').value.trim();
    
    if (categoryName && !budgetCategories.find(cat => cat.name.toLowerCase() === categoryName.toLowerCase())) {
        const newCategory = {
            id: 'custom-' + Date.now(),
            name: categoryName,
            icon: categoryIcon || '📁',
            color: getRandomColor(),
            budgeted: 0,
            spent: 0,
            percentage: 0
        };
        
        budgetCategories.push(newCategory);
        updateBudgetTab();
        document.getElementById('newCategoryName').value = '';
        document.getElementById('newCategoryIcon').value = '';
    }
}

function removeCategory(categoryId) {
    budgetCategories = budgetCategories.filter(cat => cat.id !== categoryId);
    updateBudgetTab();
}

function updateCategoryBudget(categoryId, newBudget) {
    const category = budgetCategories.find(cat => cat.id === categoryId);
    if (category) {
        category.budgeted = newBudget;
        updateBudgetTab();
        updateDashboard();
    }
}

function updateCategorySpent(categoryId, newSpent) {
    const category = budgetCategories.find(cat => cat.id === categoryId);
    if (category) {
        category.spent = newSpent;
        updateBudgetTab();
        updateDashboard();
    }
}

function getRandomColor() {
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4', '#F97316', '#22C55E', '#EC4899', '#84CC16'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Enhanced updateBudgetTab function
function updateBudgetTab() {
    const totalBudgeted = budgetCategories.reduce((sum, cat) => sum + cat.budgeted, 0);
    const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
    const remaining = totalBudgeted - totalSpent;
    
    // Update budget overview
    const overview = document.getElementById('budget-overview');
    overview.innerHTML = `
        <div class="card text-center">
            <div class="text-2xl font-bold text-blue-600">$${(userData.salary / 12).toLocaleString()}</div>
            <div class="text-sm text-gray-600">Monthly Income</div>
        </div>
        <div class="card text-center">
            <div class="text-2xl font-bold text-gray-900">$${totalBudgeted.toLocaleString()}</div>
            <div class="text-sm text-gray-600">Total Budgeted</div>
        </div>
        <div class="card text-center">
            <div class="text-2xl font-bold text-yellow-600">$${totalSpent.toLocaleString()}</div>
            <div class="text-sm text-gray-600">Total Spent</div>
        </div>
        <div class="card text-center">
            <div class="text-2xl font-bold ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}">$${remaining.toLocaleString()}</div>
            <div class="text-sm text-gray-600">Remaining</div>
        </div>
    `;
    
    // Add custom category section
    const container = document.getElementById('budget-categories');
    container.innerHTML = `
        <div class="card mb-6">
            <h3 class="text-lg font-semibold mb-4">Add Custom Category</h3>
            <div class="flex gap-3 mb-4">
                <input type="text" id="newCategoryName" class="input-field" placeholder="Category name (e.g., Gym, Coffee, etc.)">
                <input type="text" id="newCategoryIcon" class="input-field" placeholder="Icon (e.g., 🏋️, ☕)" style="max-width: 150px;">
                <button class="btn btn-primary" onclick="addCustomCategory()">Add Category</button>
            </div>
        </div>
    `;
    
    // Update budget categories with sliders
    budgetCategories.forEach(category => {
        const progress = category.budgeted > 0 ? (category.spent / category.budgeted) * 100 : 0;
        const remaining = category.budgeted - category.spent;
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category-item';
        categoryDiv.innerHTML = `
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-3">
                    <span class="emoji">${category.icon}</span>
                    <div>
                        <h3 class="font-semibold">${category.name}</h3>
                        <div class="text-sm text-gray-600">
                            Budgeted: $${category.budgeted.toLocaleString()} • 
                            Spent: $${category.spent.toLocaleString()} • 
                            <span class="${remaining >= 0 ? 'text-green-600' : 'text-red-600'}">
                                Remaining: $${remaining.toLocaleString()}
                            </span>
                        </div>
                    </div>
                </div>
                <button class="btn btn-secondary" onclick="removeCategory('${category.id}')" style="padding: 8px 12px; font-size: 12px;">Remove</button>
            </div>
            
            <div class="grid grid-2 gap-4 mb-4">
                <div>
                    <label class="block text-sm font-medium mb-2">Budget Allocation</label>
                    <input type="range" 
                           class="slider" 
                           min="0" 
                           max="${userData.salary}" 
                           value="${category.budgeted}"
                           oninput="updateCategoryBudget('${category.id}', parseInt(this.value))">
                    <div class="flex justify-between text-xs text-gray-600 mt-1">
                        <span>$0</span>
                        <span class="font-medium">$${category.budgeted.toLocaleString()}</span>
                        <span>$${userData.salary.toLocaleString()}</span>
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium mb-2">Amount Spent</label>
                    <input type="range" 
                           class="slider" 
                           min="0" 
                           max="${Math.max(category.budgeted, category.spent)}" 
                           value="${category.spent}"
                           oninput="updateCategorySpent('${category.id}', parseInt(this.value))">
                    <div class="flex justify-between text-xs text-gray-600 mt-1">
                        <span>$0</span>
                        <span class="font-medium">$${category.spent.toLocaleString()}</span>
                        <span>$${Math.max(category.budgeted, category.spent).toLocaleString()}</span>
                    </div>
                </div>
            </div>
            
            <div class="category-progress">
                <div class="category-progress-fill" style="width: ${Math.min(progress, 100)}%; background-color: ${category.color}"></div>
            </div>
            <div class="flex justify-between text-xs text-gray-600 mt-1">
                <span>0%</span>
                <span class="font-medium">${progress.toFixed(1)}% used</span>
                <span>100%</span>
            </div>
        `;
        container.appendChild(categoryDiv);
    });
}
