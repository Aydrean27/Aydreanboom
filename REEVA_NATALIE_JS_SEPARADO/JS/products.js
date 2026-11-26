// REEVA - script.js
// ===== 1. PRENDAS =====
const PRODUCTS = [
  { id: 'chaqueta-hombros', name: 'Off-Shoulder Denim Jacket', cat: 'jackets', price: 85, size: 'M', isNew: true,
    made: '1 denim jacket', story: 'A classic jean jacket opened at the shoulders, re-cut into a halter neckline and closed with a zip.' },
  { id: 'chaleco-ojal', name: 'Keyhole Denim Vest', cat: 'tops', price: 52, size: 'S', isNew: true,
    made: '1 jeans + 1 shirt lining', story: 'Panels from an old pair of jeans shaped into a fitted vest with a keyhole front.' },
  { id: 'top-cuadros-tartan', name: 'Tartan Patchwork Top', cat: 'tops', price: 58, size: 'M', isNew: true,
    made: '3 flannel shirts + denim', story: 'Three flannel shirts cut on the bias and pieced together, finished with denim trims.' },
  { id: 'halter-pelo', name: 'Fur Trim Halter', cat: 'tops', price: 64, size: 'S',
    made: '1 suede skirt + faux fur collar', story: 'A suede skirt rebuilt as an asymmetric halter, with a fur collar from an old coat.' },
  { id: 'falda-estrella-cinturon', name: 'Belted Star Skirt', cat: 'bottoms', price: 46, size: 'S', isNew: true,
    made: '1 jeans + 1 belt', story: 'Black jeans turned into a wrap mini skirt, with a frayed star and a belt sewn across.' },
  { id: 'vestido-denim-gasa', name: 'Denim Chiffon Dress', cat: 'dresses', price: 78, size: 'M',
    made: '1 jeans + 1 chiffon skirt', story: 'A washed denim bodice layered over an old chiffon skirt for an asymmetric hem.' },
  { id: 'short-tul', name: 'Mesh Ruffle Shorts', cat: 'bottoms', price: 55, size: 'S',
    made: '1 jean shorts + mesh', story: 'Dark jean shorts with long mesh ruffles cut from a party dress.' },
  { id: 'jeans-tiras', name: 'Strip Patchwork Jeans', cat: 'bottoms', price: 72, size: 'L',
    made: '7 jeans', story: 'Dozens of denim strips in every wash, sewn side by side into wide-leg jeans.' }
];
const productImg = p => '../../IMG/marketplace/' + p.id + '.png';
const CATS = { jackets: 'Jackets', tops: 'Tops', bottoms: 'Bottoms', dresses: 'Dresses' };
const findProduct = id => PRODUCTS.find(p => p.id === id);
const CLOSET = [
  { id: 'chaqueta-hombros', name: 'Off-Shoulder Denim Jacket', type: 'Jacket', material: 'Denim', len: .56,
    made: '1 denim jacket', story: 'A classic jean jacket opened at the shoulders, re-cut into a halter neckline and closed with a zip.' },
  { id: 'chaleco-ojal', name: 'Keyhole Denim Vest', type: 'Top', material: 'Denim', len: .48,
    made: '1 jeans + 1 shirt lining', story: 'Panels from an old pair of jeans shaped into a fitted vest with a keyhole front.' },
  { id: 'top-cuadros-tartan', name: 'Tartan Patchwork Top', type: 'Top', material: 'Flannel', len: .56,
    made: '3 flannel shirts + denim', story: 'Three flannel shirts cut on the bias and pieced together, finished with denim trims.' },
  { id: 'halter-pelo', name: 'Fur Trim Halter', type: 'Top', material: 'Suede', len: .64,
    made: '1 suede skirt + faux fur collar', story: 'A suede skirt rebuilt as an asymmetric halter, with a fur collar from an old coat.' },
  { id: 'falda-estrella-cinturon', name: 'Belted Star Skirt', type: 'Skirt', material: 'Denim', len: .42, hanger: 'clip',
    made: '1 jeans + 1 belt', story: 'Black jeans turned into a wrap mini skirt, with a frayed star and a belt sewn across.' },
  { id: 'vestido-denim-gasa', name: 'Denim Chiffon Dress', type: 'Dress', material: 'Denim', len: .8,
    made: '1 jeans + 1 chiffon skirt', story: 'A washed denim bodice layered over an old chiffon skirt for an asymmetric hem.' },
  { id: 'short-tul', name: 'Mesh Ruffle Shorts', type: 'Shorts', material: 'Denim', len: .8, hanger: 'clip',
    made: '1 jean shorts + mesh', story: 'Dark jean shorts with long mesh ruffles cut from a party dress.' },
  { id: 'jeans-tiras', name: 'Strip Patchwork Jeans', type: 'Jeans', material: 'Denim', len: .84, hanger: 'clip',
    made: '7 jeans', story: 'Dozens of denim strips in every wash, sewn side by side into wide-leg jeans.' }
];

