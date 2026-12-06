import { expect, test } from 'bun:test';
import compatibility from '../src/fundamentals/delivery/compatibleAnswers.json';

test('older production versions do not inherit newly approved questions', () => {
  const cases = [
    {
      unitId: 'fundamentals.cloud-concepts',
      currentVersion: '42c78f76617e83c5c87504d02e196e5e4b59a0fa88d7cc22609d3015e15ce817',
      directVersion: 'ba3c90a7f0f349f923c74577dae13686a8bbc0a921608244fed0240b5350ab85',
      olderVersions: [
        'd4bcfd5eb394d75364a75fb20e551b57296e6aaa7fcbfb88800c06568524f4a6',
        'e5817f89fc59b0e0246f866de8461c3a8bb91c6455a5c75df5b04dc443109d7b',
      ],
      oldQuestion: 'fund-cloud-103',
    },
    {
      unitId: 'fundamentals.core-services',
      currentVersion: 'd870263a219cad42322ac04fb16303dbaf6ba573733ba6760f0563e62d46121b',
      directVersion: '50a7a86a9818170315779d4d033558ace91da6e2d231068169eafc68086d57c5',
      olderVersions: ['799e3027284ccd0f28778d1e5741505d0fc3da758b6ee9f84608356219dac2a4'],
      oldQuestion: 'fund-services-001',
    },
    {
      unitId: 'fundamentals.cidr-subnets',
      currentVersion: '7e4eabc3caf5bda0aa9fa2744957e8d4100702e0da95a5b36ae86dfeba777ffd',
      directVersion: 'c6713bf51e2f7acef94bfed1f911ccd995cc6112f10e41f30fb717eb00b862e8',
      olderVersions: ['e08b00ac1e45f58debc8b786947afa97120768676e7a680f3c1ddb9e9fe66245'],
      oldQuestion: 'fund-cidr-103',
    },
    {
      unitId: 'fundamentals.observability',
      currentVersion: '263dbccbbb4c1d80c2dbd0199a35c85c7f2d8fcc21a85f468bb3482479565f6d',
      directVersion: '4de078eb5535b2d5305513031d2d7d17ba6700d97223e969cd4125d8f0c5efbd',
      olderVersions: [
        '7957f482b70cf340d863db490d026fecb5b5051908490217a9e13e2aa5561fe2',
        '6a697fa190b957aff567f18c793bbdd5c8cd880ecb15120aa99dbf77d54d739b',
      ],
      oldQuestion: 'fund-observe-106',
    },
  ] as const;

  for (const item of cases) {
    const current = compatibility.units.find(
      ({ unitId, contentVersion, previous }) =>
        unitId === item.unitId &&
        contentVersion === item.currentVersion &&
        previous.includes(item.directVersion),
    );
    const older = compatibility.units.find(
      ({ unitId, contentVersion, previous }) =>
        unitId === item.unitId &&
        contentVersion === item.currentVersion &&
        previous.includes(item.olderVersions[0]),
    );
    expect(current?.previous, item.unitId).toEqual([item.directVersion]);
    expect(older?.previous, item.unitId).toEqual(item.olderVersions);
    expect(older?.questions, item.unitId).not.toContain(item.oldQuestion);
  }
});
