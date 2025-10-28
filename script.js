/* ========================================
       DATOS ACTUALIZADOS CON LOS PRODUCTOS PROPORCIONADOS
       ======================================== */
    const PRODUCTS = [
      {
        id: 1,
        title: "Tarta de fresa (porción)",
        category: "Repostería",
        price: 7.5,
        desc: "Porción de tarta con crema y fresas",
        img: "https://th.bing.com/th/id/OIP.GKWvbsfRvoTGCWYFO9FK7wHaEK?w=322&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      },
      {
        id: 2,
        title: "Helado artesano (500ml)",
        category: "Heladería",
        price: 6.0,
        desc: "Sabor vainilla premium",
        img: "https://th.bing.com/th/id/OIP.rFc1KpEQyuB5eLQQtkycRwHaE7?w=246&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      },
      {
        id: 3,
        title: "Pan campesino (unidad)",
        category: "Panadería",
        price: 2.25,
        desc: "Pan recién horneado",
        img: "https://th.bing.com/th/id/OIP.TrdecwYPbp3jSQtflsMq7QHaE8?w=276&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      },
      {
        id: 4,
        title: "Box ejecutivo (almuerzo)",
        category: "Ejecutivos",
        price: 12.0,
        desc: "Plato gourmet para llevar",
        img: "https://sapiencia.gov.co/wp-content/uploads/2020/08/almuerzos-ejecutivo.jpg",
      },
      {
        id: 5,
        title: "Macarons (6 unidades)",
        category: "Repostería",
        price: 9.0,
        desc: "Surtido de macarons",
        img: "https://lovefoodfeed.com/wp-content/uploads/2023/01/Macarons-px-1200-01-1.jpg",
      },
      {
        id: 6,
        title: "Tarta de queso pequeña",
        category: "Gourmet",
        price: 18.0,
        desc: "Cheesecake estilo artesanal",
        img: "https://www.hola.com/horizon/original_aspect_ratio/91ead5f5ccb6-interior-tartas-age-z.jpg",
      },
      {
        id: 7,
        title: "Croissant almendrado",
        category: "Panadería",
        price: 3.5,
        desc: "Hojaldre con relleno de almendra",
        img: "https://img-global.cpcdn.com/recipes/0c72628a8c60375c/680x482cq70/hojaldre-relleno-de-chocolate-y-cubierto-de-almendra-y-azucar-foto-principal.jpg",
      },
      {
        id: 8,
        title: "Sorbete de limón (vaso)",
        category: "Heladería",
        price: 4.0,
        desc: "Ligero y refrescante",
        img: "https://queapetito.com/wp-content/uploads/2018/07/Sorbete-de-Lim%C3%B3n.jpg",
      },
      {
        id: 9,
        title: "Café gourmet (para llevar)",
        category: "Gourmet",
        price: 2.8,
        desc: "Café de origen, molido al momento",
        img: "https://s1.eestatic.com/2022/03/14/actualidad/657194829_222676211_1706x960.jpg",
      },
    ];

    // Convertir PRODUCTS a INVENTORY con datos de stock
    const INVENTORY = PRODUCTS.map(product => ({
      id: product.id,
      name: product.title,
      unit: product.title.includes('(porción)') ? 'porción' : 
            product.title.includes('(500ml)') ? 'unidad' :
            product.title.includes('(unidad)') ? 'unidad' :
            product.title.includes('(almuerzo)') ? 'unidad' :
            product.title.includes('(6 unidades)') ? 'caja' :
            product.title.includes('(vaso)') ? 'vaso' :
            product.title.includes('(para llevar)') ? 'unidad' : 'unidad',
      current: Math.floor(Math.random() * 30) + 1,
      min: 15,
      critical: 5,
      supplier: (product.id % 3) + 1,
      category: product.category,
      price: product.price,
      desc: product.desc,
      img: product.img
    }));

    let receiptHistory = JSON.parse(localStorage.getItem('gratitude_receipts')) || [
      { date: "2025-10-22", supplier: "Frutas del Campo S.A.", product: "Tarta de fresa (porción)", quantity: 20, unit: "porción" },
      { date: "2025-10-21", supplier: "Lácteos Verde", product: "Helado artesano (500ml)", quantity: 40, unit: "unidad" },
      { date: "2025-10-20", supplier: "Molino Real", product: "Pan campesino (unidad)", quantity: 50, unit: "unidad" }
    ];

    let SUPPLIERS = JSON.parse(localStorage.getItem('gratitude_suppliers')) || [
      { id: 1, name: "Frutas del Campo S.A.", contact: "Juan Martínez", phone: "555-1234", email: "juan@frutascampo.com", products: [1, 4, 7] },
      { id: 2, name: "Lácteos Verde", contact: "María López", phone: "555-5678", email: "maria@lacteosverde.com", products: [2, 6, 8] },
      { id: 3, name: "Molino Real", contact: "Carlos Ruiz", phone: "555-9012", email: "carlos@mollinoreal.com", products: [3, 5, 9] }
    ];

    let SUPPLIER_ORDERS = JSON.parse(localStorage.getItem('gratitude_supplier_orders')) || [
      { id: 1, supplierId: 1, productId: 1, quantity: 15, status: "pending", date: "2025-10-25", urgency: "normal" },
      { id: 2, supplierId: 2, productId: 2, quantity: 30, status: "delayed", date: "2025-10-20", urgency: "urgent" },
      { id: 3, supplierId: 3, productId: 3, quantity: 40, status: "completed", date: "2025-10-18", urgency: "normal" }
    ];

    /* ========================================
       UTILIDADES
       ======================================== */
    const getStockClass = (current, min, critical) => {
      if (current <= critical) return 'stock-critical';
      if (current <= min) return 'stock-warning';
      return 'stock-safe';
    };

    const getStockText = (current, min, critical) => {
      if (current <= critical) return 'CRÍTICO';
      if (current <= min) return 'BAJO';
      return 'SUFICIENTE';
    };

    const showToast = (message, type = 'success') => {
      const container = document.querySelector('.toast-container');
      const toastId = 'toast-' + Date.now();
      const toast = document.createElement('div');
      toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : 'danger'} border-0`;
      toast.id = toastId;
      toast.setAttribute('role', 'alert');
      toast.innerHTML = `
        <div class="d-flex">
          <div class="toast-body">${message}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
      `;
      container.appendChild(toast);
      const bsToast = new bootstrap.Toast(toast);
      bsToast.show();
      toast.addEventListener('hidden.bs.toast', () => toast.remove());
    };

    /* ========================================
       RENDERIZADO
       ======================================== */
    const renderInventoryStats = () => {
      const critical = INVENTORY.filter(i => i.current <= i.critical).length;
      const low = INVENTORY.filter(i => i.current <= i.min && i.current > i.critical).length;
      const safe = INVENTORY.filter(i => i.current > i.min).length;
      document.getElementById('inventoryStats').innerHTML = `
        <div class="stat-card stat-critical"><i class="fas fa-exclamation-circle text-danger"></i><div class="stat-value">${critical}</div><div>Críticos</div></div>
        <div class="stat-card stat-warning"><i class="fas fa-exclamation-triangle text-warning"></i><div class="stat-value">${low}</div><div>Stock Bajo</div></div>
        <div class="stat-card stat-safe"><i class="fas fa-check-circle text-success"></i><div class="stat-value">${safe}</div><div>Suficiente</div></div>
        <div class="stat-card stat-safe"><i class="fas fa-boxes text-info"></i><div class="stat-value">${INVENTORY.length}</div><div>Total Productos</div></div>
      `;
    };

    const renderLowStockAlerts = () => {
      const critical = INVENTORY.filter(i => i.current <= i.critical);
      const low = INVENTORY.filter(i => i.current <= i.min && i.current > i.critical);
      const container = document.getElementById('lowStockAlerts');
      if (!critical.length && !low.length) return container.innerHTML = '';

      let html = '';
      if (critical.length) {
        html += `<div class="alert-card mb-3"><h5><i class="fas fa-exclamation-triangle"></i> Alertas CRÍTICAS (${critical.length})</h5><ul class="mb-0">${critical.map(i => `<li><strong>${i.name}:</strong> ${i.current} ${i.unit} (crítico: ${i.critical})</li>`).join('')}</ul></div>`;
      }
      if (low.length) {
        html += `<div class="alert alert-warning"><h5><i class="fas fa-exclamation-circle"></i> Stock Bajo (${low.length})</h5><ul class="mb-0">${low.map(i => `<li><strong>${i.name}:</strong> ${i.current} ${i.unit} (mín: ${i.min})</li>`).join('')}</ul></div>`;
      }
      container.innerHTML = html;
    };

    const renderInventory = () => {
      const grid = document.getElementById('inventoryGrid');
      grid.innerHTML = '';
      INVENTORY.forEach(item => {
        const supplier = SUPPLIERS.find(s => s.id === item.supplier);
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 mb-3';
        col.innerHTML = `
          <div class="card inventory-card">
            <h6 class="mb-2">${item.name}</h6>
            <p class="mb-1"><strong>Categoría:</strong> ${item.category}</p>
            <p class="mb-1"><strong>Stock:</strong> ${item.current} ${item.unit}</p>
            <p class="mb-1"><strong>Mínimo:</strong> ${item.min} ${item.unit}</p>
            <p class="mb-1"><strong>Crítico:</strong> ${item.critical} ${item.unit}</p>
            <p class="mb-2"><strong>Proveedor:</strong> ${supplier?.name || 'N/A'}</p>
            <span class="stock-level ${getStockClass(item.current, item.min, item.critical)}">${getStockText(item.current, item.min, item.critical)}</span>
            <button class="btn btn-outline-success mt-2" onclick="quickOrder(${item.id})"><i class="fas fa-shopping-cart"></i> Pedir</button>
          </div>
        `;
        grid.appendChild(col);
      });
    };

    const renderReceiptHistory = () => {
      const container = document.getElementById('receiptHistory');
      const recent = receiptHistory.slice(0, 10);
      container.innerHTML = recent.length ? recent.map(r => `
        <div class="history-item d-flex justify-content-between">
          <div><strong>${r.product}</strong> - ${r.quantity} ${r.unit}<br><small class="text-muted">${r.supplier}</small></div>
          <div class="text-end"><small class="text-muted">${r.date}</small></div>
        </div>
      `).join('') : '<p class="text-muted">No hay recepciones registradas.</p>';
    };

    const renderSuppliers = () => {
      const grid = document.getElementById('suppliersGrid');
      grid.innerHTML = '';
      document.getElementById('totalSuppliers').textContent = SUPPLIERS.length;
      document.getElementById('pendingOrders').textContent = SUPPLIER_ORDERS.filter(o => o.status === 'pending').length;
      document.getElementById('delayedOrders').textContent = SUPPLIER_ORDERS.filter(o => o.status === 'delayed').length;

      SUPPLIERS.forEach(s => {
        const products = INVENTORY.filter(i => s.products.includes(i.id)).map(i => i.name).join(', ');
        const activeOrders = SUPPLIER_ORDERS.filter(o => o.supplierId === s.id && o.status !== 'completed').length;
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 mb-3';
        col.innerHTML = `
          <div class="card supplier-card">
            <h6 class="mb-2">${s.name}</h6>
            <p class="mb-1"><strong>Contacto:</strong> ${s.contact}</p>
            <p class="mb-1"><strong>Teléfono:</strong> ${s.phone}</p>
            <p class="mb-1"><strong>Email:</strong> ${s.email}</p>
            <p class="mb-1"><strong>Productos:</strong> ${products}</p>
            <p class="mb-2"><strong>Pedidos activos:</strong> ${activeOrders}</p>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-success">Contactar</button>
              <button class="btn btn-sm btn-outline-primary">Editar</button>
            </div>
          </div>
        `;
        grid.appendChild(col);
      });
    };

    const renderReports = () => {
      const now = new Date();
      document.getElementById('reportLastUpdate').textContent = now.toLocaleDateString('es-ES');
      
      const criticalItems = INVENTORY.filter(i => i.current <= i.critical).length;
      const lowStockItems = INVENTORY.filter(i => i.current <= i.min && i.current > i.critical).length;
      const monthlyOrders = SUPPLIER_ORDERS.filter(o => new Date(o.date).getMonth() === now.getMonth() && new Date(o.date).getFullYear() === now.getFullYear()).length;
      const monthlySpending = SUPPLIER_ORDERS.filter(o => new Date(o.date).getMonth() === now.getMonth()).reduce((sum, o) => sum + o.quantity * 5, 0);

      document.getElementById('criticalItems').textContent = criticalItems;
      document.getElementById('lowStockItems').textContent = lowStockItems;
      document.getElementById('monthlyOrders').textContent = monthlyOrders;
      document.getElementById('monthlySpending').textContent = `$${monthlySpending}`;

      // Actualizar barras de progreso
      document.getElementById('criticalProgress').style.width = `${(criticalItems / INVENTORY.length) * 100}%`;
      document.getElementById('lowProgress').style.width = `${(lowStockItems / INVENTORY.length) * 100}%`;
      document.getElementById('ordersProgress').style.width = `${Math.min((monthlyOrders / 50) * 100, 100)}%`;
      document.getElementById('spendingProgress').style.width = `${Math.min((monthlySpending / 1000) * 100, 100)}%`;

      const lowList = document.getElementById('lowStockList');
      const lowItems = INVENTORY.filter(i => i.current <= i.min).slice(0, 5);
      document.getElementById('lowStockCount').textContent = lowItems.length;
      
      lowList.innerHTML = lowItems.length ? lowItems.map(i => `
        <div class="list-group-item d-flex justify-content-between align-items-center">
          <div><strong>${i.name}</strong><br><small class="text-muted">${i.current} ${i.unit} (mín: ${i.min})</small></div>
          <span class="stock-level ${getStockClass(i.current, i.min, i.critical)}">${getStockText(i.current, i.min, i.critical)}</span>
        </div>
      `).join('') : '<div class="p-4 text-center text-muted"><i class="fas fa-box-open fa-2x mb-3"></i><p class="mb-0">No hay productos con stock bajo</p></div>';

      const upcoming = document.getElementById('upcomingOrders');
      const pending = SUPPLIER_ORDERS.filter(o => ['pending', 'delayed'].includes(o.status)).slice(0, 5);
      document.getElementById('upcomingCount').textContent = pending.length;
      
      upcoming.innerHTML = pending.length ? pending.map(o => {
        const s = SUPPLIERS.find(x => x.id === o.supplierId);
        const p = INVENTORY.find(x => x.id === o.productId);
        return `<div class="list-group-item"><div class="d-flex justify-content-between"><div><strong>${p?.name}</strong><br><small class="text-muted">${s?.name}</small></div><div class="text-end">${o.quantity} ${p?.unit}<br><small class="text-muted">${o.date}</small></div></div><span class="badge ${o.status === 'delayed' ? 'bg-danger' : 'bg-warning'}">${o.status === 'delayed' ? 'Atrasado' : 'Pendiente'}</span></div>`;
      }).join('') : '<div class="p-4 text-center text-muted"><i class="fas fa-clock fa-2x mb-3"></i><p class="mb-0">No hay pedidos pendientes</p></div>';
    };

    const populateProductSelect = () => {
      // Para el formulario de recepción
      const receiptSelect = document.getElementById('receiptProduct');
      receiptSelect.innerHTML = '<option value="">Seleccionar producto...</option>';
      INVENTORY.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = `${item.name} (${item.current} ${item.unit} en stock)`;
        receiptSelect.appendChild(option);
      });

      // Para el selector de proveedores
      const supplierSelect = document.getElementById('supplierName');
      supplierSelect.innerHTML = '<option value="">Seleccionar proveedor...</option>';
      SUPPLIERS.forEach(supplier => {
        const option = document.createElement('option');
        option.value = supplier.id;
        option.textContent = supplier.name;
        supplierSelect.appendChild(option);
      });

      // Para el modal de pedido rápido
      const orderSupplierSelect = document.getElementById('orderSupplier');
      orderSupplierSelect.innerHTML = '<option value="">Seleccionar proveedor...</option>';
      SUPPLIERS.forEach(supplier => {
        const option = document.createElement('option');
        option.value = supplier.id;
        option.textContent = supplier.name;
        orderSupplierSelect.appendChild(option);
      });

      // Para el modal de nuevo proveedor
      const supplierProductsSelect = document.getElementById('supplierProducts');
      supplierProductsSelect.innerHTML = '';
      INVENTORY.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = item.name;
        supplierProductsSelect.appendChild(option);
      });
    };

    /* ========================================
       ACCIONES
       ======================================== */
    const registerReceipt = () => {
      const supplierId = +document.getElementById('supplierName').value;
      const productId = +document.getElementById('receiptProduct').value;
      const quantity = +document.getElementById('receiptQuantity').value;
      const date = document.getElementById('receiptDate').value;

      if (!supplierId || !productId || !quantity || !date) return showToast('Completa todos los campos', 'danger');

      const product = INVENTORY.find(p => p.id === productId);
      const supplier = SUPPLIERS.find(s => s.id === supplierId);
      if (!product || !supplier) return;

      product.current += quantity;
      receiptHistory.unshift({ 
        id: receiptHistory.length ? Math.max(...receiptHistory.map(r => r.id)) + 1 : 1, 
        date, 
        supplier: supplier.name, 
        product: product.name, 
        quantity, 
        unit: product.unit 
      });
      receiptHistory = receiptHistory.slice(0, 50);
      localStorage.setItem('gratitude_receipts', JSON.stringify(receiptHistory));

      ['supplierName', 'receiptProduct', 'receiptQuantity'].forEach(id => document.getElementById(id).value = '');
      document.getElementById('receiptDate').value = new Date().toISOString().split('T')[0];

      [renderLowStockAlerts, renderInventory, renderReceiptHistory, renderInventoryStats, renderReports].forEach(f => f());
      showToast(`Recepción registrada: ${quantity} ${product.unit} de ${product.name}`);
    };

    const addNewSupplier = () => {
      const name = document.getElementById('supplierNameInput').value.trim();
      const contact = document.getElementById('supplierContact').value.trim();
      if (!name || !contact) return showToast('Nombre y contacto son obligatorios', 'danger');

      const newSupplier = {
        id: SUPPLIERS.length ? Math.max(...SUPPLIERS.map(s => s.id)) + 1 : 1,
        name, 
        contact,
        phone: document.getElementById('supplierPhone').value.trim(),
        email: document.getElementById('supplierEmail').value.trim(),
        products: Array.from(document.getElementById('supplierProducts').selectedOptions).map(o => +o.value)
      };

      SUPPLIERS.push(newSupplier);
      localStorage.setItem('gratitude_suppliers', JSON.stringify(SUPPLIERS));
      populateProductSelect(); 
      renderSuppliers();
      
      // Reset form
      document.getElementById('supplierNameInput').value = '';
      document.getElementById('supplierContact').value = '';
      document.getElementById('supplierPhone').value = '';
      document.getElementById('supplierEmail').value = '';
      document.getElementById('supplierProducts').selectedIndex = -1;
      
      // Close modal
      bootstrap.Modal.getInstance(document.getElementById('supplierModal')).hide();
      showToast(`Proveedor "${name}" agregado`);
    };

    window.quickOrder = (productId) => {
      const product = INVENTORY.find(p => p.id === productId);
      const suppliers = SUPPLIERS.filter(s => s.products.includes(productId));
      const supplierSelect = document.getElementById('orderSupplier');
      supplierSelect.innerHTML = '<option value="">Seleccionar proveedor...</option>';
      suppliers.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.id; 
        opt.textContent = s.name;
        supplierSelect.appendChild(opt);
      });
      const productSelect = document.getElementById('orderProduct');
      productSelect.innerHTML = `<option value="${product.id}">${product.name} (${product.current} ${product.unit})</option>`;
      new bootstrap.Modal(document.getElementById('quickOrderModal')).show();
    };

    const submitQuickOrder = () => {
      const supplierId = +document.getElementById('orderSupplier').value;
      const productId = +document.getElementById('orderProduct').value;
      const quantity = +document.getElementById('orderQuantity').value;
      if (!supplierId || !productId || !quantity) return showToast('Completa todos los campos', 'danger');

      const newOrder = {
        id: SUPPLIER_ORDERS.length ? Math.max(...SUPPLIER_ORDERS.map(o => o.id)) + 1 : 1,
        supplierId, 
        productId, 
        quantity,
        status: "pending",
        date: new Date().toISOString().split('T')[0],
        urgency: document.getElementById('orderUrgency').value
      };

      SUPPLIER_ORDERS.push(newOrder);
      localStorage.setItem('gratitude_supplier_orders', JSON.stringify(SUPPLIER_ORDERS));
      renderSuppliers(); 
      renderReports();
      bootstrap.Modal.getInstance(document.getElementById('quickOrderModal')).hide();
      showToast('Pedido realizado');
    };

    const searchInventory = () => {
      const term = document.getElementById('inventorySearch').value.toLowerCase();
      const filtered = term ? INVENTORY.filter(i => i.name.toLowerCase().includes(term)) : INVENTORY;
      const grid = document.getElementById('inventoryGrid');
      grid.innerHTML = '';
      
      if (filtered.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5"><i class="fas fa-box-open fa-3x text-muted mb-3"></i><h4 class="text-muted">No se encontraron productos</h4></div>';
        return;
      }
      
      filtered.forEach(item => {
        const supplier = SUPPLIERS.find(s => s.id === item.supplier);
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 mb-3';
        col.innerHTML = `
          <div class="card inventory-card">
            <h6 class="mb-2">${item.name}</h6>
            <p class="mb-1"><strong>Categoría:</strong> ${item.category}</p>
            <p class="mb-1"><strong>Stock:</strong> ${item.current} ${item.unit}</p>
            <p class="mb-1"><strong>Mínimo:</strong> ${item.min} ${item.unit}</p>
            <p class="mb-1"><strong>Crítico:</strong> ${item.critical} ${item.unit}</p>
            <p class="mb-2"><strong>Proveedor:</strong> ${supplier?.name || 'N/A'}</p>
            <span class="stock-level ${getStockClass(item.current, item.min, item.critical)}">${getStockText(item.current, item.min, item.critical)}</span>
            <button class="btn btn-outline-success mt-2" onclick="quickOrder(${item.id})"><i class="fas fa-shopping-cart"></i> Pedir</button>
          </div>
        `;
        grid.appendChild(col);
      });
    };

    const searchReceipts = () => {
      const term = document.getElementById('receiptSearch').value.toLowerCase();
      const filtered = term ? receiptHistory.filter(r => r.product.toLowerCase().includes(term) || r.supplier.toLowerCase().includes(term)) : receiptHistory.slice(0, 10);
      const container = document.getElementById('receiptHistory');
      container.innerHTML = filtered.length ? filtered.map(r => `
        <div class="history-item d-flex justify-content-between">
          <div><strong>${r.product}</strong> - ${r.quantity} ${r.unit}<br><small class="text-muted">${r.supplier}</small></div>
          <div class="text-end"><small class="text-muted">${r.date}</small></div>
        </div>
      `).join('') : '<p class="text-muted">No se encontraron resultados.</p>';
    };

    const clearReceiptHistory = () => {
      if (confirm('¿Limpiar todo el historial? Esta acción no se puede deshacer.')) {
        receiptHistory = [];
        localStorage.setItem('gratitude_receipts', '[]');
        renderReceiptHistory();
        showToast('Historial limpiado');
      }
    };

    const exportInventoryReport = () => {
      const csv = ["Producto,Categoría,Stock Actual,Unidad,Mínimo,Crítico,Estado", ...INVENTORY.map(i => `${i.name},${i.category},${i.current},${i.unit},${i.min},${i.critical},${getStockText(i.current, i.min, i.critical)}`)].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; 
      a.download = `reporte_inventario_${new Date().toISOString().split('T')[0]}.csv`;
      a.click(); 
      URL.revokeObjectURL(url);
      showToast('Reporte exportado');
    };

    const refreshReports = () => {
      renderReports();
      showToast('Reportes actualizados');
    };

    /* ========================================
       INICIALIZACIÓN
       ======================================== */
    document.addEventListener('DOMContentLoaded', () => {
      [renderInventoryStats, renderLowStockAlerts, renderInventory, renderReceiptHistory, renderSuppliers, renderReports, populateProductSelect].forEach(f => f());
      document.getElementById('receiptDate').value = new Date().toISOString().split('T')[0];

      document.getElementById('submitReceiptBtn').onclick = registerReceipt;
      document.getElementById('saveSupplierBtn').onclick = addNewSupplier;
      document.getElementById('quickOrderBtn').onclick = () => new bootstrap.Modal(document.getElementById('quickOrderModal')).show();
      document.getElementById('submitQuickOrderBtn').onclick = submitQuickOrder;
      document.getElementById('exportInventoryReportBtn').onclick = exportInventoryReport;
      document.getElementById('printInventoryReportBtn').onclick = () => window.print();
      document.getElementById('refreshReportBtn').onclick = refreshReports;
      document.getElementById('inventorySearch').oninput = searchInventory;
      document.getElementById('receiptSearch').oninput = searchReceipts;
      document.getElementById('clearReceiptHistory').onclick = clearReceiptHistory;
      document.getElementById('logoutBtn').onclick = (e) => { 
        e.preventDefault(); 
        showToast('Sesión cerrada'); 
        setTimeout(() => location.href = 'index.html', 1500); 
      };
    });