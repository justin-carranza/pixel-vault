// Run with: npm run check:data
// This validation script uses Node only; it needs no extra test library.
import { products, platforms, findProduct, formatPrice } from '../src/data/products.js';

let failures = 0;
const ids = new Set();

for (const product of products) {
  if (ids.has(product.id)) { console.error(`Duplicate product ID: ${product.id}`); failures++; }
  ids.add(product.id);

  if (!product.name || !product.description || !product.platform) {
    console.error(`Product has missing information: ${product.id}`);
    failures++;
  }
  if (!platforms.includes(product.platform)) {
    console.error(`Product has a platform without a catalog filter: ${product.id}`);
    failures++;
  }
  if (!['Games', 'Consoles', 'Accessories'].includes(product.type)) {
    console.error(`Invalid product type: ${product.id}`);
    failures++;
  }
  if (product.price <= 0 || product.stock < 0 || !findProduct(product.id)) {
    console.error(`Invalid price, inventory, or lookup: ${product.id}`);
    failures++;
  }
}

if (formatPrice(12.5) !== '$12.50') { console.error('Price formatter is broken.'); failures++; }
if (!products.some((product) => product.featured)) { console.error('Homepage has no featured products.'); failures++; }

if (failures) {
  console.error(`${failures} validation issue(s) found.`);
  process.exit(1);
}
console.log(`All ${products.length} sample products validated successfully!`);
