export interface Step {
  title: string;
  description: string;
  image: string;
}

export interface Guide {
  id: string;
  title: string;
  description: string;
  icon: string;
  steps: Step[];
}

export const guides: Guide[] = [
  {
    id: 'setup-account',
    title: 'How To Setup Account',
    description: 'Learn how to create and configure your Bpilot account.',
    icon: 'UserPlus',
    steps: [
      {
        title: 'Step 1',
        description: 'Visit the official Bpilot website and click on the "View Pricing" button to see available subscription plans.',
        image: '/Support Modules/Module 1/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'Choose the plan that best fits your pharmacy\'s needs and click the button to continue.',
        image: '/Support Modules/Module 1/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Enter your personal and pharmacy details in the registration form, then proceed to the payment section.',
        image: '/Support Modules/Module 1/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'If you have a discount code, enter it in the coupon field and apply it to receive a special offer.',
        image: '/Support Modules/Module 1/S4.jfif'
      },
      {
        title: 'Step 5',
        description: 'Complete the payment process securely to activate your Bpilot subscription.',
        image: '/Support Modules/Module 1/S5.jfif'
      },
      {
        title: 'Step 6',
        description: 'Log in to your dashboard and click the "Settings" icon to begin your final account configuration.',
        image: '/Support Modules/Module 1/S6.jfif'
      },
      {
        title: 'Step 7',
        description: 'Fill out the account setup form with your verified information and click "Save" to register your profile.',
        image: '/Support Modules/Module 1/S7.jfif'
      },
      {
        title: 'Step 8',
        description: 'Once your profile is saved, launch the Bpilot software application on your computer.',
        image: '/Support Modules/Module 1/S8.jfif'
      },
      {
        title: 'Step 9',
        description: 'In the software, use your Bpilot ID to authenticate your license and connect to the server.',
        image: '/Support Modules/Module 1/S9.jfif'
      },
      {
        title: 'Step 10',
        description: 'On first-time login, create your Admin credentials. Use these to securely access and manage your personal pharmacy database.',
        image: '/Support Modules/Module 1/S10.jfif'
      },
      {
        title: 'Step 11',
        description: 'Congratulations! Your account and software are now fully set up and ready for operation.',
        image: '/Support Modules/Module 1/S11.jfif'
      }
    ]
  },
  {
    id: 'store-profile',
    title: 'How to Setup Store Profile',
    description: 'Step-by-step guide to setting up your pharmacy store profile.',
    icon: 'Store',
    steps: [
      {
        title: 'Step 1',
        description: 'Click on the "Profile" or "Account" icon located at the top right corner of your dashboard.',
        image: '/Support Modules/Module 2/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'Select "Store Profile" from the menu to access your business settings page.',
        image: '/Support Modules/Module 2/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Enter your pharmacy name, address, contact details, and GST/License information, then click "Save Settings" to update your profile.',
        image: '/Support Modules/Module 2/S3.jfif'
      }
    ]
  },
  {
    id: 'add-products',
    title: 'How to Add Products',
    description: 'Learn how to add new medicines and products to your inventory.',
    icon: 'PackagePlus',
    steps: [
      {
        title: 'Step 1',
        description: 'Navigate to the "Products" module from the sidebar menu.',
        image: '/Support Modules/Module 3/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'On the Inventory Management page, click the "+ Add Product" button.',
        image: '/Support Modules/Module 3/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Type the name of the medicine or product in the "Product Name" field.',
        image: '/Support Modules/Module 3/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'Use the "AI Auto-fill" feature to automatically generate the Category, Track Mark (Location), and Description for your product.',
        image: '/Support Modules/Module 3/S4.jfif'
      },
      {
        title: 'Step 5',
        description: 'Review the auto-filled information for accuracy and click "Save Product" to add it to your inventory.',
        image: '/Support Modules/Module 3/S5.jfif'
      },
      {
        title: 'Step 6',
        description: 'The product is now added! You can view it in your list with its assigned shelf location and category.',
        image: '/Support Modules/Module 3/S6.jfif'
      }
    ]
  },
  {
    id: 'add-customer',
    title: 'How to Add New Customer',
    description: 'Guide to registering new customers in your pharmacy database.',
    icon: 'UserPlus',
    steps: [
      {
        title: 'Step 1',
        description: 'Click on the "Customers" module in the sidebar dashboard.',
        image: '/Support Modules/Module 4/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'In the Customer Management section, click the "+ Add Customer" button.',
        image: '/Support Modules/Module 4/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Enter the customer\'s full name, phone number, email address, and physical address, then click "Register Customer".',
        image: '/Support Modules/Module 4/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'The customer is now registered! You can now track their purchase history and manage any credit (Udhaar) balances.',
        image: '/Support Modules/Module 4/S4.jfif'
      }
    ]
  },
  {
    id: 'import-products',
    title: 'How to Import Products List',
    description: 'Learn how to bulk import products using Excel templates.',
    icon: 'FileUp',
    steps: [
      {
        title: 'Step 1',
        description: 'Open the "Products" module from the sidebar menu.',
        image: '/Support Modules/Module 5/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'On the Inventory Management page, click the "Import" button.',
        image: '/Support Modules/Module 5/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Click "Download Template" to get the correct Excel format. After filling it with your product data, click "Continue to Upload".',
        image: '/Support Modules/Module 5/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'Review the data preview to ensure everything is correct, then click "Confirm Import" to save the products.',
        image: '/Support Modules/Module 5/S4.jfif'
      },
      {
        title: 'Step 5',
        description: 'All imported products will now automatically appear in your Inventory Management list.',
        image: '/Support Modules/Module 5/S5.jfif'
      }
    ]
  },
  {
    id: 'import-customers',
    title: 'How to Import Customers List',
    description: 'Step-by-step guide to bulk importing customer data.',
    icon: 'Users',
    steps: [
      {
        title: 'Step 1',
        description: 'Navigate to the "Customers" module from the sidebar.',
        image: '/Support Modules/Module 6/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'In the Customer Management dashboard, click the "Import" button.',
        image: '/Support Modules/Module 6/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Download the Excel template, fill in your customer records, and then click "Continue to Upload".',
        image: '/Support Modules/Module 6/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'Verify the imported data in the preview window and click "Confirm Import" to finalize the process.',
        image: '/Support Modules/Module 6/S4.jfif'
      },
      {
        title: 'Step 5',
        description: 'Your entire customer list will now be available in the Customer Management table.',
        image: '/Support Modules/Module 6/S5.jfif'
      }
    ]
  },
  {
    id: 'supplier-deals',
    title: 'How to Make Entries of Supplier Deals',
    description: 'Learn how to record purchase deals and update stock from suppliers.',
    icon: 'Truck',
    steps: [
      {
        title: 'Step 1',
        description: 'Click on the "Supplier Details" module in the sidebar menu.',
        image: '/Support Modules/Module 7/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'On the Supplier Management page, click the "+ Add Supplier" button.',
        image: '/Support Modules/Module 7/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Fill in the supplier\'s company name, contact person, and address, then click "Save Supplier".',
        image: '/Support Modules/Module 7/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'The newly added supplier will now appear in your list on the left. Select them to view their details.',
        image: '/Support Modules/Module 7/S4.jfif'
      },
      {
        title: 'Step 5',
        description: 'Click the "+ New Purchase Deal" button in the Deal History section.',
        image: '/Support Modules/Module 7/S5.jfif'
      },
      {
        title: 'Step 6',
        description: 'In the New Purchase Deal form, use the search box to find and select the products you are purchasing.',
        image: '/Support Modules/Module 7/S6.jfif'
      },
      {
        title: 'Step 7',
        description: 'Select the product from the dropdown list to add it to your purchase deal.',
        image: '/Support Modules/Module 7/S7.jfif'
      },
      {
        title: 'Step 8',
        description: 'Enter the quantity (Qty), Cost Price, Sale Price, and Expiry Date for each item.',
        image: '/Support Modules/Module 7/S8.jfif'
      },
      {
        title: 'Step 9',
        description: 'Review the total amount, enter the paid amount and any discounts, then click "Confirm & Update Stock".',
        image: '/Support Modules/Module 7/S9.jfif'
      },
      {
        title: 'Step 10',
        description: 'The transaction will be saved and displayed in the supplier\'s Deal History as "Completed".',
        image: '/Support Modules/Module 7/S10.jfif'
      },
      {
        title: 'Step 11',
        description: 'Click on the deal anytime to view the full breakdown of items purchased and financial details.',
        image: '/Support Modules/Module 7/S11.jfif'
      }
    ]
  },
  {
    id: 'create-receipt',
    title: 'How to Create Receipt for Customers',
    description: 'Learn how to generate professional invoices and manage sales transactions.',
    icon: 'Receipt',
    steps: [
      {
        title: 'Step 1',
        description: 'Navigate to the "Receipts / POS" module from the sidebar dashboard.',
        image: '/Support Modules/Module 8/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'Click the "+ New Receipt" button to start a new sales transaction.',
        image: '/Support Modules/Module 8/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Search for an existing customer or click "+ Add New" to register a new one for this receipt.',
        image: '/Support Modules/Module 8/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'Once the customer is selected, their basic details and any outstanding balance (Udhaar) will be displayed.',
        image: '/Support Modules/Module 8/S4.jfif'
      },
      {
        title: 'Step 5',
        description: 'Use the "Search & Add Products" box to find the medicines or items the customer wants to buy.',
        image: '/Support Modules/Module 8/S5.jfif'
      },
      {
        title: 'Step 6',
        description: 'Select the product from the list to add it to the billing area.',
        image: '/Support Modules/Module 8/S6.jfif'
      },
      {
        title: 'Step 7',
        description: 'Select the specific batch of the product to ensure accurate expiry tracking.',
        image: '/Support Modules/Module 8/S7.jfif'
      },
      {
        title: 'Step 8',
        description: 'Enter the quantity (Qty) for the item. The total price will update automatically.',
        image: '/Support Modules/Module 8/S8.jfif'
      },
      {
        title: 'Step 9',
        description: 'Review the subtotal, apply any discounts, and enter the amount paid by the customer.',
        image: '/Support Modules/Module 8/S9.jfif'
      },
      {
        title: 'Step 10',
        description: 'Click "Complete Transaction" to finalize the sale and update your inventory.',
        image: '/Support Modules/Module 8/S10.jfif'
      },
      {
        title: 'Step 11',
        description: 'Your professional receipt is ready! You can now print it or share it with the customer.',
        image: '/Support Modules/Module 8/S11.jfif'
      }
    ]
  },
  {
    id: 'add-income',
    title: 'How to Add Incomes to Your Transaction',
    description: 'Learn how to record miscellaneous income and track your pharmacy\'s revenue.',
    icon: 'TrendingUp',
    steps: [
      {
        title: 'Step 1',
        description: 'Click on the "Transactions" module in the sidebar dashboard.',
        image: '/Support Modules/Module 9/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'On the Financial Records page, click the "Add Income" button.',
        image: '/Support Modules/Module 9/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Enter a description for the income (e.g., "Consultation Fee") and the amount, then click "Save Income".',
        image: '/Support Modules/Module 9/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'The income entry will now appear in your "Recent Transactions" list and update your "Total Income" and "Net Profit".',
        image: '/Support Modules/Module 9/S4.jfif'
      }
    ]
  },
  {
    id: 'add-expense',
    title: 'How to Add Expenses to Your Transaction',
    description: 'Guide to recording business expenses and managing your pharmacy\'s costs.',
    icon: 'TrendingDown',
    steps: [
      {
        title: 'Step 1',
        description: 'Navigate to the "Transactions" module from the sidebar dashboard.',
        image: '/Support Modules/Module 10/S1.jfif'
      },
      {
        title: 'Step 2',
        description: 'In the Financial Records section, click the "Add Expense" button.',
        image: '/Support Modules/Module 10/S2.jfif'
      },
      {
        title: 'Step 3',
        description: 'Enter the expense description (e.g., "Rent" or "Electricity") and the amount, then click "Save Expense".',
        image: '/Support Modules/Module 10/S3.jfif'
      },
      {
        title: 'Step 4',
        description: 'The new expense record will be saved, and your total expenses and net profit will be recalculated instantly.',
        image: '/Support Modules/Module 10/S4.jfif'
      }
    ]
  }
];
