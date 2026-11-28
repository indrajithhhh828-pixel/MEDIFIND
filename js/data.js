const medicines = [
    {
        id: 1,
        brand: "Paracare",
        salt: "Paracetamol",
        category: "Pain Relief",
        manufacturer: "Demo Pharma A",
        strength: "500 mg",
        packaging: "Strip of 10",
        mrp: 25,
        generic: [
            { name: "Paracetamol Generic A", price: 12 },
            { name: "Paracetamol Generic B", price: 15 }
        ]
    },
    {
        id: 2,
        brand: "AcidEase",
        salt: "Omeprazole",
        category: "Acidity",
        manufacturer: "Demo Pharma B",
        strength: "20 mg",
        packaging: "Strip of 10",
        mrp: 60,
        generic: [
            { name: "Omeprazole Generic A", price: 35 },
            { name: "Omeprazole Generic B", price: 42 }
        ]
    },
    {
        id: 3,
        brand: "AllerCare",
        salt: "Cetirizine",
        category: "Allergy",
        manufacturer: "Demo Pharma C",
        strength: "10 mg",
        packaging: "Strip of 10",
        mrp: 30,
        generic: [
            { name: "Cetirizine Generic A", price: 14 },
            { name: "Cetirizine Generic B", price: 18 }
        ]
    },
    {
        id: 4,
        brand: "VitaPlus",
        salt: "Vitamin C",
        category: "Supplement",
        manufacturer: "Demo Pharma D",
        strength: "500 mg",
        packaging: "Strip of 10",
        mrp: 80,
        generic: [
            { name: "Vitamin C Generic A", price: 50 },
            { name: "Vitamin C Generic B", price: 60 }
        ]
    },
    {
        id: 5,
        brand: "PainRelief",
        salt: "Ibuprofen",
        category: "Pain Relief",
        manufacturer: "Demo Pharma E",
        strength: "200 mg",
        packaging: "Strip of 10",
        mrp: 40,
        generic: [
            { name: "Ibuprofen Generic A", price: 24 },
            { name: "Ibuprofen Generic B", price: 30 }
        ]
    }
];

const pharmacies = [
    {
        name: "City Care Pharmacy",
        address: "12 Main Market Road",
        phone: "9876500001",
        stock: {1:"Available",2:"Available",3:"Low Stock",4:"Available",5:"Out of Stock"}
    },
    {
        name: "Health First Chemist",
        address: "25 College Road",
        phone: "9876500002",
        stock: {1:"Low Stock",2:"Out of Stock",3:"Available",4:"Out of Stock",5:"Available"}
    },
    {
        name: "Community Medical Store",
        address: "8 Station Road",
        phone: "9876500003",
        stock: {1:"Out of Stock",2:"Available",3:"Available",4:"Low Stock",5:"Out of Stock"}
    },
    {
        name: "Wellness Pharmacy",
        address: "41 Green Park Street",
        phone: "9876500004",
        stock: {1:"Available",2:"Low Stock",3:"Available",4:"Available",5:"Available"}
    }
];
