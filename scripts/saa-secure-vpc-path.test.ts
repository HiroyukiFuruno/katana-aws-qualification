import { expect, test } from 'bun:test';
import { readFile } from 'node:fs/promises';
import { imageCatalog } from '../src/images/catalog.ts';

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

function svgBox(svg: string, id: string): Box {
  const group = svg.match(new RegExp(`<g data-cell-id="${id}">([\\s\\S]*?)</g>`));
  const rect = group?.[1].match(
    /<rect x="([0-9.]+)" y="([0-9.]+)" width="([0-9.]+)" height="([0-9.]+)"/u,
  );
  if (!rect) throw new Error(`Missing SVG rectangle: ${id}`);
  return { x: Number(rect[1]), y: Number(rect[2]), width: Number(rect[3]), height: Number(rect[4]) };
}

function relative(child: Box, parent: Box): Box {
  return { x: child.x - parent.x, y: child.y - parent.y, width: child.width, height: child.height };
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

test('published SVG dimensions and AZ-relative geometry match both Draw.io sources', async () => {
  const cases = [
    {
      sourcePath: sources[0],
      svgPath: 'public/qualification-learning/figures/saa-c03/saa-secure-vpc-path.svg',
      asset: 'qualification-learning/figures/saa-c03/saa-secure-vpc-path',
    },
    {
      sourcePath: sources[1],
      svgPath: 'public/qualification-learning/figures/saa-c03/saa-secure-vpc-path.ja.svg',
      asset: 'qualification-learning/figures/saa-c03/saa-secure-vpc-path.ja',
    },
  ];
  for (const item of cases) {
    const source = await readFile(item.sourcePath, 'utf8');
    const svg = await readFile(item.svgPath, 'utf8');
    const asset = imageCatalog.assets[item.asset];
    if (!asset?.width || !asset.height) throw new Error(`Missing catalog dimensions: ${item.asset}`);
    const root = svg
      .match(/<svg\b[^>]*\bviewBox="([^"]+)"/u)?.[1]
      .split(/\s+/u)
      .map(Number);
    const tag = svg.match(/<svg\b[^>]*>/u)?.[0];
    expect(Number(tag?.match(/\bwidth="([0-9.]+)(?:px)?"/u)?.[1])).toBe(asset.width);
    expect(Number(tag?.match(/\bheight="([0-9.]+)(?:px)?"/u)?.[1])).toBe(asset.height);
    expect(root?.[2]).toBe(asset.width);
    expect(root?.[3]).toBe(asset.height);
    for (const zone of ['A', 'B']) {
      const sourceAz = geometry(source, `az${zone}`);
      const sourceData = geometry(source, `data${zone}`);
      const sourceRds = geometry(source, `rds${zone}`);
      const svgAz = svgBox(svg, `az${zone}`);
      const svgData = svgBox(svg, `data${zone}`);
      const svgRds = svgBox(svg, `rds${zone}`);
      expect(svgAz.width).toBe(sourceAz.width);
      expect(svgAz.height).toBe(sourceAz.height);
      expect(relative(svgData, svgAz)).toEqual(sourceData);
      expect(relative(svgRds, svgData)).toEqual(sourceRds);
    }
  }
});
