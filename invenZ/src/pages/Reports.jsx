// src/pages/Reports.jsx - With Real Backend Data
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { reportService } from '../services';
import './Reports.css';

const Reports = () => {
  const navigate = useNavigate();
  const [reportType, setReportType] = useState('sales');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [exportError, setExportError] = useState(null);

  const reportTypes = [
    { id: 'sales', label: 'Sales Report', icon: '📊' },
    { id: 'stock', label: 'Stock Report', icon: '📦' },
    { id: 'suppliers', label: 'Supplier Report', icon: '🏢' },
    { id: 'profit', label: 'Profit Report', icon: '💰' }
  ];

  // ✅ Generate Report from real backend
  const handleGenerate = async () => {
    setLoading(true);
    setExportError(null);

    try {
      let data = null;
      const params = {};
      if (dateRange.start) params.from = dateRange.start;
      if (dateRange.end) params.to = dateRange.end;

      if (reportType === 'sales') {
        const response = await reportService.getSalesReport(params);
        data = {
          title: 'Sales Report',
          icon: '📊',
          columns: ['Order No', 'Customer', 'Status', 'Amount', 'Date'],
          data: (response.orders || []).map(o => ({
            order_no: o.order_number,
            customer: o.customer_name,
            status: o.status,
            amount: parseFloat(o.total_amount) || 0,
            date: o.order_date,
          })),
          total: (response.orders || []).length,
        };
      } else if (reportType === 'stock') {
        const response = await reportService.getStockReport();
        data = {
          title: 'Stock Report',
          icon: '📦',
          columns: ['SKU', 'Product', 'Category', 'Current Stock', 'Min Stock', 'Status'],
          data: (response.products || []).map(p => ({
            sku: p.sku,
            product: p.name,
            category: p.category || '-',
            current_stock: p.current_stock,
            min_stock: p.min_stock,
            status: p.current_stock === 0 ? 'Out of Stock' :
                    p.current_stock <= p.min_stock ? 'Low Stock' : 'In Stock',
          })),
          total: (response.products || []).length,
        };
      } else if (reportType === 'suppliers') {
        const response = await reportService.getSupplierReport();
        data = {
          title: 'Supplier Report',
          icon: '🏢',
          columns: ['Name', 'Contact', 'Email', 'Phone', 'Status'],
          data: (response.suppliers || []).map(s => ({
            name: s.name,
            contact: s.contact_person || '-',
            email: s.email || '-',
            phone: s.phone || '-',
            status: s.status,
          })),
          total: (response.suppliers || []).length,
        };
      } else if (reportType === 'profit') {
        const response = await reportService.getProfitReport(params);
        data = {
          title: 'Profit Report',
          icon: '💰',
          columns: ['SKU', 'Product', 'Qty Sold', 'Revenue', 'Cost', 'Profit'],
          data: (response.products || []).map(p => ({
            sku: p.sku,
            product: p.product_name,
            qty_sold: p.total_quantity_sold,
            revenue: parseFloat(p.total_revenue) || 0,
            cost: parseFloat(p.total_cost) || 0,
            profit: parseFloat(p.profit) || 0,
          })),
          total: (response.products || []).length,
        };
      }

      setReportData({
        ...data,
        generated: new Date().toLocaleString(),
      });
    } catch (error) {
      console.error('Generate report error:', error);
      setExportError('Failed to generate report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Export to Excel
  const exportToExcel = async () => {
    if (!reportData) {
      alert('Please generate a report first!');
      return;
    }

    try {
      const XLSX = await import('xlsx');
      const excelData = reportData.data.map(item => {
        const row = {};
        reportData.columns.forEach(col => {
          const key = col.toLowerCase().replace(/ /g, '_');
          row[col] = item[key] !== undefined ? item[key] : '';
        });
        return row;
      });

      const ws = XLSX.utils.json_to_sheet(excelData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Report');
      XLSX.writeFile(wb, `${reportData.title}_${new Date().toISOString().slice(0,10)}.xlsx`);
      alert('✅ Excel file downloaded!');
    } catch (error) {
      console.error('Excel export error:', error);
      setExportError('Failed to export Excel. Please install xlsx: npm install xlsx');
    }
  };

  // ✅ Export to PDF
  const exportToPDF = async () => {
    if (!reportData) {
      alert('Please generate a report first!');
      return;
    }

    try {
      const jsPDFModule = await import('jspdf');
      const autoTableModule = await import('jspdf-autotable');
      const jsPDF = jsPDFModule.default;
      const autoTable = autoTableModule.default;

      const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      doc.setFontSize(20);
      doc.setTextColor('#1B5E20');
      doc.text(`${reportData.icon} InvenZ - ${reportData.title}`, 14, 20);

      doc.setFontSize(10);
      doc.setTextColor('#666');
      doc.text(`Generated: ${reportData.generated}`, 14, 30);
      doc.text(`Total Records: ${reportData.total}`, 14, 36);

      doc.setDrawColor('#1B5E20');
      doc.line(14, 40, pageWidth - 14, 40);

      const tableHeaders = reportData.columns;
      const tableRows = reportData.data.map(item => {
        return reportData.columns.map(col => {
          const key = col.toLowerCase().replace(/ /g, '_');
          let value = item[key];
          if (value === undefined || value === null) value = '';
          if (typeof value === 'number' && (col.toLowerCase().includes('amount') || col.toLowerCase().includes('revenue') || col.toLowerCase().includes('cost') || col.toLowerCase().includes('profit'))) {
            value = `Rs. ${value.toLocaleString()}`;
          }
          if (col.toLowerCase().includes('date') && value) {
            value = new Date(value).toLocaleDateString();
          }
          return value;
        });
      });

      autoTable(doc, {
        head: [tableHeaders],
        body: tableRows,
        startY: 45,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: '#1B5E20', textColor: '#FFFFFF' },
        alternateRowStyles: { fillColor: '#F5F9F5' },
        margin: { left: 14, right: 14 },
        didDrawPage: () => {
          doc.setFontSize(8);
          doc.setTextColor('#999');
          doc.text(`© ${new Date().getFullYear()} InvenZ`, 14, pageHeight - 10);
        }
      });

      doc.save(`${reportData.title}_${new Date().toISOString().slice(0,10)}.pdf`);
      alert('✅ PDF file downloaded!');
    } catch (error) {
      console.error('PDF export error:', error);
      setExportError('Failed to export PDF. Please install: npm install jspdf jspdf-autotable');
    }
  };

  return (
    <div className="reports-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Dashboard</button>

      <div className="page-header">
        <h1>📋 Reports</h1>
        <p>Generate and view reports for your business</p>
        {exportError && (
          <div className="error-banner"><span>⚠️</span> {exportError}</div>
        )}
      </div>

      <div className="report-controls">
        <div className="report-types">
          {reportTypes.map((type) => (
            <button
              key={type.id}
              className={`report-type-btn ${reportType === type.id ? 'active' : ''}`}
              onClick={() => setReportType(type.id)}
            >
              <span className="report-icon">{type.icon}</span>
              {type.label}
            </button>
          ))}
        </div>

        <div className="date-range">
          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
            />
          </div>
          <button className="btn-generate" onClick={handleGenerate} disabled={loading}>
            {loading ? '⏳ Generating...' : '📊 Generate Report'}
          </button>
        </div>
      </div>

      {reportData && (
        <div className="report-card">
          <div className="report-card-header">
            <div className="report-title-section">
              <span className="report-icon-large">{reportData.icon}</span>
              <div>
                <h2>{reportData.title}</h2>
                <p>Generated: {reportData.generated}</p>
              </div>
            </div>
            <div className="report-actions">
              <button className="btn-excel" onClick={exportToExcel}>📥 Export Excel</button>
              <button className="btn-pdf" onClick={exportToPDF}>📄 Export PDF</button>
            </div>
          </div>

          <div className="report-meta">
            <span>📊 Total Records: <strong>{reportData.total}</strong></span>
            <span>📅 Report Type: <strong>{reportData.title}</strong></span>
          </div>

          <div className="report-table-wrapper">
            <table className="report-table">
              <thead>
                <tr>
                  {reportData.columns.map((col, index) => (
                    <th key={index}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reportData.data.length === 0 ? (
                  <tr>
                    <td colSpan={reportData.columns.length} style={{ textAlign: 'center', padding: '20px' }}>
                      No records found
                    </td>
                  </tr>
                ) : (
                  reportData.data.map((item, rowIndex) => (
                    <tr key={rowIndex}>
                      {reportData.columns.map((col, colIndex) => {
                        const key = col.toLowerCase().replace(/ /g, '_');
                        let value = item[key];
                        if (value === undefined || value === null) value = '';
                        
                        if (typeof value === 'number' && (col.toLowerCase().includes('amount') || col.toLowerCase().includes('revenue') || col.toLowerCase().includes('cost') || col.toLowerCase().includes('profit'))) {
                          value = `Rs. ${value.toLocaleString()}`;
                        }
                        if (col.toLowerCase().includes('date') && value) {
                          value = new Date(value).toLocaleDateString();
                        }
                        
                        if (col.toLowerCase().includes('status')) {
                          const statusClass = String(value).toLowerCase().replace(/ /g, '-');
                          return (
                            <td key={colIndex}>
                              <span className={`status-badge ${statusClass}`}>{value}</span>
                            </td>
                          );
                        }
                        return <td key={colIndex}>{value}</td>;
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="report-footer">
            <span>Generated by InvenZ v1.0.0</span>
            <span>© {new Date().getFullYear()} InvenZ - Smart Inventory Management</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;