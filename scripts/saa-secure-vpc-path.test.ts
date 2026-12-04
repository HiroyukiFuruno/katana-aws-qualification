import { expect, test } from 'bun:test';
import { readFile } from 'node:fs/promises';

type Box = { x: number; y: number; width: number; height: number };

const sources = [
  'src/qualificationLearning/figures-source/saa-c03/saa-secure-vpc-path.drawio',
  'src/qualificationLearning/figures-source/saa-c03/saa-secure-vpc-path.ja.drawio',
];

function geometry(source: string, id: string): Box {
  const cell = source.match(new RegExp(`<mxCell id="${id}"[\\s\\S]*?<mxGeometry ([^>]*)/>`));
  if (!cell) throw new Error(`Missing geometry: ${id}`);
  const value = (name: string) => Number(cell[1].match(new RegExp(`${name}="([0-9.]+)"`))?.[1]);
  return { x: value('x'), y: value('y'), width: value('width'), height: value('height') };
}

function contained(child: Box, parent: Box): boolean {
  return (
    child.x >= 0 &&
    child.y >= 0 &&
    child.x + child.width <= parent.width &&
    child.y + child.height <= parent.height
  );
}

test('SAA secure VPC data subnet and RDS remain inside each AZ in both source languages', async () => {
  for (const path of sources) {
    const source = await readFile(path, 'utf8');
    for (const zone of ['A', 'B']) {
      const az = geometry(source, `az${zone}`);
      const data = geometry(source, `data${zone}`);
      const rds = geometry(source, `rds${zone}`);
      expect(contained(data, az)).toBe(true);
      expect(contained(rds, data)).toBe(true);
    }
  }
});

test('AZ containment rejects a box that crosses the frame boundary', () => {
  const az = { x: 0, y: 0, width: 100, height: 100 };
  expect(contained({ x: 10, y: 10, width: 80, height: 90 }, az)).toBe(true);
  expect(contained({ x: 10, y: 10, width: 80, height: 91 }, az)).toBe(false);
});
