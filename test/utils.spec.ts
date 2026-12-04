// @ts-nocheck
import * as utils from '../src/utils.js';
import {StripeError} from '../src/Error.js';
import {expect} from 'chai';

describe('utils', () => {
  describe('detectRuntime', () => {
    const nodeProcess = {versions: {node: '22.0.0'}};

    it('detects Node.js', () => {
      expect(utils.detectRuntime({process: nodeProcess})).to.deep.equal({
        name: 'node',
        version: '22.0.0',
      });
    });

    it('detects Bun even though it exposes a Node-compatible process', () => {
      expect(
        utils.detectRuntime({process: nodeProcess, Bun: {version: '1.2.3'}})
      ).to.deep.equal({name: 'bun', version: '1.2.3'});
    });

    it('detects Deno even though it exposes a Node-compatible process', () => {
      expect(
        utils.detectRuntime({
          process: nodeProcess,
          Deno: {version: {deno: '2.1.0'}},
        })
      ).to.deep.equal({name: 'deno', version: '2.1.0'});
    });

    it('detects Vercel Edge', () => {
      expect(utils.detectRuntime({EdgeRuntime: 'edge-runtime'})).to.deep.equal({
        name: 'edge-light',
        version: null,
      });
    });

    it('detects Cloudflare Workers', () => {
      expect(
        utils.detectRuntime({navigator: {userAgent: 'Cloudflare-Workers'}})
      ).to.deep.equal({name: 'workerd', version: null});
    });

    it('returns null for an unknown runtime', () => {
      expect(utils.detectRuntime({})).to.be.null;
    });

    it('detects the current runtime by default', () => {
      expect(utils.detectRuntime()).to.deep.equal({
        name: 'node',
        version: process.versions.node,
      });
    });
  });

  describe('makeURLInterpolator', () => {
    it('Interpolates values into a prepared template', () => {
      const template = utils.makeURLInterpolator('/some/url/{foo}/{baz}?ok=1');

      expect(template({foo: 1, baz: 2})).to.equal('/some/url/1/2?ok=1');

      expect(template({foo: '', baz: ''})).to.equal('/some/url//?ok=1');

      expect(template({foo: 0, baz: 't'})).to.equal('/some/url/0/t?ok=1');

      expect(
        // Test encoding:
        template({foo: 'FOO', baz: '__::baz::__'})
      ).to.equal('/some/url/FOO/__%3A%3Abaz%3A%3A__?ok=1');
    });
  });

  describe('extractUrlParams', () => {
    it('works with multiple params', () => {
      expect(
        utils.extractUrlParams(
          'accounts/{accountId}/external_accounts/{externalAccountId}'
        )
      ).to.deep.equal(['accountId', 'externalAccountId']);
    });
  });

  describe('queryStringifyRequestData', () => {
    it('Handles basic types', () => {
      expect(
        utils.queryStringifyRequestData({
          a: 1,
          b: 'foo',
        })
      ).to.equal('a=1&b=foo');
    });

    it('Handles Dates', () => {
      expect(
        utils.queryStringifyRequestData({
          date: new Date('2009-02-13T23:31:30Z'),
          created: {
            gte: new Date('2009-02-13T23:31:30Z'),
            lt: new Date('2044-05-01T01:28:21Z'),
          },
        })
      ).to.equal(
        [
          'date=1234567890',
          'created[gte]=1234567890',
          'created[lt]=2345678901',
        ].join('&')
      );
    });

    it('Handles deeply nested object', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {
            b: {
              c: {
                d: 2,
              },
            },
          },
        })
      ).to.equal('a[b][c][d]=2');
    });

    it('Handles arrays of objects', () => {
      expect(
        utils.queryStringifyRequestData({
          a: [{b: 'c'}, {b: 'd'}],
        })
      ).to.equal('a[0][b]=c&a[1][b]=d');
    });

    it('Handles indexed arrays', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {
            0: {b: 'c'},
            1: {b: 'd'},
          },
        })
      ).to.equal('a[0][b]=c&a[1][b]=d');
    });

    it('Creates a string from an object, handling shallow nested objects', () => {
      expect(
        utils.queryStringifyRequestData({
          test: 1,
          foo: 'baz',
          somethingElse: '::""%&',
          nested: {
            1: 2,
            'a n o t h e r': null,
          },
        })
      ).to.equal(
        [
          'test=1',
          'foo=baz',
          'somethingElse=%3A%3A%22%22%25%26',
          'nested[1]=2',
          'nested[a%20n%20o%20t%20h%20e%20r]=',
        ].join('&')
      );
    });

    it('Handles v2 arrays', () => {
      expect(
        utils.queryStringifyRequestData(
          {
            include: ['a', 'b'],
          },
          'v2'
        )
      ).to.equal('include[0]=a&include[1]=b');
    });

    // Additional comprehensive tests for edge cases
    it('Handles empty object', () => {
      expect(utils.queryStringifyRequestData({})).to.equal('');
    });

    it('Handles empty string value', () => {
      expect(utils.queryStringifyRequestData({a: ''})).to.equal('a=');
    });

    it('Handles boolean values', () => {
      expect(
        utils.queryStringifyRequestData({
          t: true,
          f: false,
        })
      ).to.equal('t=true&f=false');
    });

    it('Handles zero and negative numbers', () => {
      expect(
        utils.queryStringifyRequestData({
          zero: 0,
          negative: -42,
          float: 3.14,
        })
      ).to.equal('zero=0&negative=-42&float=3.14');
    });

    it('Handles undefined values by omitting them', () => {
      expect(
        utils.queryStringifyRequestData({
          a: 1,
          b: undefined,
          c: 3,
        })
      ).to.equal('a=1&c=3');
    });

    it('Handles null values as empty string', () => {
      expect(
        utils.queryStringifyRequestData({
          a: null,
        })
      ).to.equal('a=');
    });

    it('Handles arrays of primitives', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: [1, 2, 3],
        })
      ).to.equal('arr[0]=1&arr[1]=2&arr[2]=3');
    });

    it('Handles empty arrays', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: [],
        })
      ).to.equal('');
    });

    it('Handles arrays with mixed types', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: ['a', 1, true],
        })
      ).to.equal('arr[0]=a&arr[1]=1&arr[2]=true');
    });

    it('Handles special characters in values', () => {
      expect(
        utils.queryStringifyRequestData({
          special: '!@#$%^&*()+=',
        })
      ).to.equal('special=%21%40%23%24%25%5E%26%2A%28%29%2B%3D');
    });

    it('Handles unicode characters', () => {
      expect(
        utils.queryStringifyRequestData({
          emoji: '\u{1F600}',
          chinese: '\u4E2D\u6587',
        })
      ).to.equal('emoji=%F0%9F%98%80&chinese=%E4%B8%AD%E6%96%87');
    });

    it('Handles keys with special characters', () => {
      expect(
        utils.queryStringifyRequestData({
          'key with spaces': 'value',
        })
      ).to.equal('key%20with%20spaces=value');
    });

    it('Handles nested arrays of objects', () => {
      expect(
        utils.queryStringifyRequestData({
          items: [
            {name: 'a', qty: 1},
            {name: 'b', qty: 2},
          ],
        })
      ).to.equal(
        'items[0][name]=a&items[0][qty]=1&items[1][name]=b&items[1][qty]=2'
      );
    });

    it('Handles deeply nested arrays', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {
            b: [{c: 1}, {c: 2}],
          },
        })
      ).to.equal('a[b][0][c]=1&a[b][1][c]=2');
    });

    it('Handles Date at midnight UTC', () => {
      expect(
        utils.queryStringifyRequestData({
          date: new Date('2000-01-01T00:00:00Z'),
        })
      ).to.equal('date=946684800');
    });

    it('Handles nested empty objects', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {},
        })
      ).to.equal('');
    });

    it('Handles mixed nested structures', () => {
      expect(
        utils.queryStringifyRequestData({
          user: {
            name: 'John',
            emails: ['a@b.com', 'c@d.com'],
            address: {
              city: 'NYC',
            },
          },
        })
      ).to.equal(
        'user[name]=John&user[emails][0]=a%40b.com&user[emails][1]=c%40d.com&user[address][city]=NYC'
      );
    });

    it('Handles sparse arrays by including indices', () => {
      const sparseArray: (number | undefined)[] = [];
      sparseArray[0] = 1;
      sparseArray[2] = 3;
      expect(
        utils.queryStringifyRequestData({
          arr: sparseArray,
        })
      ).to.equal('arr[0]=1&arr[2]=3');
    });

    it('Handles objects with numeric string keys', () => {
      expect(
        utils.queryStringifyRequestData({
          obj: {
            '0': 'zero',
            '1': 'one',
          },
        })
      ).to.equal('obj[0]=zero&obj[1]=one');
    });

    it('Preserves order of object keys', () => {
      expect(
        utils.queryStringifyRequestData({
          z: 1,
          a: 2,
          m: 3,
        })
      ).to.equal('z=1&a=2&m=3');
    });

    it('Handles URL-like values', () => {
      expect(
        utils.queryStringifyRequestData({
          url: 'https://example.com/path?query=1',
        })
      ).to.equal('url=https%3A%2F%2Fexample.com%2Fpath%3Fquery%3D1');
    });

    it('Handles newlines and tabs in values', () => {
      expect(
        utils.queryStringifyRequestData({
          text: 'line1\nline2\ttab',
        })
      ).to.equal('text=line1%0Aline2%09tab');
    });

    // Additional edge cases from qs library patterns
    it('Handles currency symbols and extended unicode', () => {
      expect(
        utils.queryStringifyRequestData({
          euro: '€',
          hebrew: 'א',
          surrogate: '𐐷',
        })
      ).to.equal('euro=%E2%82%AC&hebrew=%D7%90&surrogate=%F0%90%90%B7');
    });

    // This is important behavior to enforce since this is how users can
    // unset emptyable fields. Client-side they are set to `null`, and
    // we send them to the server as empty strings. The server will then
    // unset that field.
    it('Handles nested null values', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {
            b: null,
            c: 'value',
          },
        })
      ).to.equal('a[b]=&a[c]=value');
    });

    it('Handles nested undefined values by omitting them', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {
            b: undefined,
            c: 'value',
          },
        })
      ).to.equal('a[c]=value');
    });

    it('Handles arrays with null elements', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: [1, null, 3],
        })
      ).to.equal('arr[0]=1&arr[1]=&arr[2]=3');
    });

    it('Handles arrays with undefined elements by omitting them', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: [1, undefined, 3],
        })
      ).to.equal('arr[0]=1&arr[2]=3');
    });

    it('Handles very large numbers', () => {
      expect(
        utils.queryStringifyRequestData({
          big: Number.MAX_SAFE_INTEGER,
          scientific: 1e10,
        })
      ).to.equal('big=9007199254740991&scientific=10000000000');
    });

    it('Handles keys with brackets', () => {
      expect(
        utils.queryStringifyRequestData({
          'a[b]': 'c',
        })
      ).to.equal('a[b]=c');
    });

    it('Handles keys with equals signs', () => {
      expect(
        utils.queryStringifyRequestData({
          'a=b': 'c',
        })
      ).to.equal('a%3Db=c');
    });

    it('Handles keys with ampersands', () => {
      expect(
        utils.queryStringifyRequestData({
          'a&b': 'c',
        })
      ).to.equal('a%26b=c');
    });

    it('Handles values with equals signs', () => {
      expect(
        utils.queryStringifyRequestData({
          a: 'b=c',
        })
      ).to.equal('a=b%3Dc');
    });

    it('Handles values with ampersands', () => {
      expect(
        utils.queryStringifyRequestData({
          a: 'b&c',
        })
      ).to.equal('a=b%26c');
    });

    it('Handles empty string keys', () => {
      expect(
        utils.queryStringifyRequestData({
          '': 'value',
        })
      ).to.equal('=value');
    });

    it('Handles multiple levels of empty objects', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {b: {}},
        })
      ).to.equal('');
    });

    it('Handles arrays containing empty objects', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: [{}, {a: 1}],
        })
      ).to.equal('arr[1][a]=1');
    });

    it('Handles arrays containing empty arrays', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: [[], [1, 2]],
        })
      ).to.equal('arr[1][0]=1&arr[1][1]=2');
    });

    it('Handles dates before Unix epoch (negative timestamps)', () => {
      expect(
        utils.queryStringifyRequestData({
          date: new Date('1960-01-01T00:00:00Z'),
        })
      ).to.equal('date=-315619200');
    });

    it('Handles single element arrays', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: ['only'],
        })
      ).to.equal('arr[0]=only');
    });

    it('Handles only own properties, not inherited ones', () => {
      const parent = {inherited: 'should not appear'};
      const child = Object.create(parent);
      child.own = 'should appear';
      expect(utils.queryStringifyRequestData(child)).to.equal(
        'own=should%20appear'
      );
    });

    it('Handles plus signs in values', () => {
      expect(
        utils.queryStringifyRequestData({
          a: 'b+c',
        })
      ).to.equal('a=b%2Bc');
    });

    it('Handles tilde characters (should not encode)', () => {
      expect(
        utils.queryStringifyRequestData({
          a: '~test~',
        })
      ).to.equal('a=~test~');
    });

    it('Handles very deeply nested structures (6+ levels)', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {b: {c: {d: {e: {f: 'deep'}}}}},
        })
      ).to.equal('a[b][c][d][e][f]=deep');
    });

    it('Handles arrays at different nesting depths', () => {
      expect(
        utils.queryStringifyRequestData({
          a: {
            shallow: ['x'],
            deep: {
              arr: ['y', 'z'],
            },
          },
        })
      ).to.equal('a[shallow][0]=x&a[deep][arr][0]=y&a[deep][arr][1]=z');
    });

    it('Handles carriage returns', () => {
      expect(
        utils.queryStringifyRequestData({
          text: 'line1\r\nline2',
        })
      ).to.equal('text=line1%0D%0Aline2');
    });

    it('Handles backslashes', () => {
      expect(
        utils.queryStringifyRequestData({
          path: 'C:\\Users\\test',
        })
      ).to.equal('path=C%3A%5CUsers%5Ctest');
    });

    it('Handles quotes in values', () => {
      expect(
        utils.queryStringifyRequestData({
          single: "it's",
          double: 'say "hello"',
        })
      ).to.equal('single=it%27s&double=say%20%22hello%22');
    });

    it('Handles mixed array with all falsy values', () => {
      expect(
        utils.queryStringifyRequestData({
          arr: [0, false, '', null],
        })
      ).to.equal('arr[0]=0&arr[1]=false&arr[2]=&arr[3]=');
    });

    it('Handles object with all undefined values', () => {
      expect(
        utils.queryStringifyRequestData({
          a: undefined,
          b: undefined,
        })
      ).to.equal('');
    });

    it('Handles realistic Stripe metadata pattern', () => {
      expect(
        utils.queryStringifyRequestData({
          metadata: {
            order_id: '12345',
            customer_email: 'test@example.com',
          },
        })
      ).to.equal(
        'metadata[order_id]=12345&metadata[customer_email]=test%40example.com'
      );
    });

    it('Handles realistic Stripe expand pattern', () => {
      expect(
        utils.queryStringifyRequestData({
          expand: ['customer', 'invoice.subscription'],
        })
      ).to.equal('expand[0]=customer&expand[1]=invoice.subscription');
    });

    it('Handles realistic Stripe line_items pattern', () => {
      expect(
        utils.queryStringifyRequestData({
          line_items: [
            {price: 'price_123', quantity: 2},
            {price: 'price_456', quantity: 1},
          ],
        })
      ).to.equal(
        'line_items[0][price]=price_123&line_items[0][quantity]=2&line_items[1][price]=price_456&line_items[1][quantity]=1'
      );
    });

    it('Handles realistic Stripe date filter pattern', () => {
      expect(
        utils.queryStringifyRequestData({
          created: {
            gte: 1609459200,
            lte: 1640995199,
          },
          limit: 100,
        })
      ).to.equal('created[gte]=1609459200&created[lte]=1640995199&limit=100');
    });

    it('Handles percent signs in values', () => {
      expect(
        utils.queryStringifyRequestData({
          discount: '20%',
        })
      ).to.equal('discount=20%25');
    });

    it('Handles hash/pound signs in values', () => {
      expect(
        utils.queryStringifyRequestData({
          color: '#ffffff',
        })
      ).to.equal('color=%23ffffff');
    });

    it('Handles at signs in values', () => {
      expect(
        utils.queryStringifyRequestData({
          email: 'test@test.com',
        })
      ).to.equal('email=test%40test.com');
    });

    it('Handles colons in values', () => {
      expect(
        utils.queryStringifyRequestData({
          time: '12:30:00',
        })
      ).to.equal('time=12%3A30%3A00');
    });

    it('Handles semicolons in values', () => {
      expect(
        utils.queryStringifyRequestData({
          list: 'a;b;c',
        })
      ).to.equal('list=a%3Bb%3Bc');
    });

    it('Handles nested arrays at top level', () => {
      expect(
        utils.queryStringifyRequestData({
          matrix: [
            [1, 2],
            [3, 4],
          ],
        })
      ).to.equal('matrix[0][0]=1&matrix[0][1]=2&matrix[1][0]=3&matrix[1][1]=4');
    });

    it('Handles Date objects with milliseconds precision', () => {
      // 1234567890123 ms = 1234567890 seconds (floor)
      expect(
        utils.queryStringifyRequestData({
          date: new Date(1234567890123),
        })
      ).to.equal('date=1234567890');
    });

    // Client-side, it is possible to set a field to `NaN` by accident.
    // E.g. `value = undefined / 100`. When we convert this to a string,
    // the user will get a clear error from the server:
    // {
    //   "error": {
    //     "message": "Invalid decimal: NaN",
    //     "param": "percent_off",
    //     ...
    //   }
    // }
    // In the future, we may decide to throw an error instead of converting
    // to string.
    it('Handles NaN by converting to string', () => {
      expect(
        utils.queryStringifyRequestData({
          value: NaN,
        })
      ).to.equal('value=NaN');
    });

    // Client-side, it is possible to set a field to `Infinity` by accident.
    // E.g. `value = 1 / 0`. When we convert this to a string,
    // the user will get a clear error from the server:
    // {
    //   "error": {
    //     "message": "Invalid decimal: Infinity",
    //     "param": "value",
    //     ...
    //   }
    // }
    // In the future, we may decide to throw an error instead of converting
    // to string.
    it('Handles Infinity by converting to string', () => {
      expect(
        utils.queryStringifyRequestData({
          value: Infinity,
          neg: -Infinity,
        })
      ).to.equal('value=Infinity&neg=-Infinity');
    });
  });

  describe('jsonStringifyRequestData', () => {
    it('JSON stringifies data', () => {
      expect(
        utils.jsonStringifyRequestData({
          a: 1,
          b: 'foo',
        })
      ).to.equal('{"a":1,"b":"foo"}');
    });

    it('Handles Dates', () => {
      expect(
        utils.jsonStringifyRequestData({
          date: new Date('2009-02-13T23:31:30Z'),
          created: {
            gte: new Date('2009-02-13T23:31:30Z'),
            lt: new Date('2044-05-01T01:28:21Z'),
          },
        })
      ).to.equal(
        '{"date":"1234567890","created":{"gte":"1234567890","lt":"2345678901"}}'
      );
    });
  });

  describe('removeNullish', () => {
    it('removes empty properties and leaves non-empty ones', () => {
      expect(
        utils.removeNullish({
          cat: 3,
          dog: false,
          rabbit: undefined,
          pointer: null,
        })
      ).to.eql({
        cat: 3,
        dog: false,
      });
    });

    it('throws an error if not given an object', () => {
      expect(() => {
        utils.removeNullish('potato');
      }).to.throw();
    });
  });

  describe('flattenAndStringify', () => {
    it('Stringifies primitive types', () => {
      expect(
        utils.flattenAndStringify({
          a: 1,
          b: 'foo',
          c: true,
          d: null,
        })
      ).to.eql({a: '1', b: 'foo', c: 'true', d: ''});
    });

    it('Handles nested undefined, null, and Date values', () => {
      expect(
        utils.flattenAndStringify({
          x: {
            omitted: undefined,
            empty: null,
            date: new Date('2009-02-13T23:31:30Z'),
          },
        })
      ).to.eql({
        'x[empty]': '',
        'x[date]': '1234567890',
      });
    });

    it('Flattens nested values', () => {
      expect(
        utils.flattenAndStringify({
          x: {
            a: 1,
            b: 'foo',
          },
        })
      ).to.eql({'x[a]': '1', 'x[b]': 'foo'});
    });

    it('Does not flatten File objects', () => {
      expect(
        utils.flattenAndStringify({
          file: {
            data: 'foo',
          },
          x: {
            a: 1,
          },
        })
      ).to.eql({file: {data: 'foo'}, 'x[a]': '1'});
    });

    it('Does not flatten Buffer objects', () => {
      const buf = Buffer.from('Hi!');
      const flattened = utils.flattenAndStringify({
        buf,
        x: {
          a: 1,
        },
      });
      expect(flattened).to.have.property('buf');
      expect(flattened.buf).to.deep.equal(buf);
      expect(flattened).to.have.property('x[a]');
      expect(flattened['x[a]']).to.equal('1');
    });
  });

  describe('validateInteger', () => {
    it("Returns the given value if it's a valid integer", () => {
      const cases = [1, 0x123, 1e3, Number.MAX_SAFE_INTEGER];

      cases.forEach((int) => {
        expect(utils.validateInteger('magicNumber', int)).to.equal(int);
      });
    });

    it('Throws an error if the value is not an integer', () => {
      const cases = ['foo', 1.2, Number.POSITIVE_INFINITY];

      cases.forEach((val) => {
        expect(() => {
          utils.validateInteger('magicNumber', val);
        }).to.throw();
      });
    });

    it('Returns a default value if n is not provided', () => {
      const expected = 1000;
      [null, undefined].forEach((t) => {
        expect(utils.validateInteger('magicNumber', t, expected)).to.equal(
          expected
        );
      });
    });

    it('Throws if neither value nor default is set', () => {
      expect(() => {
        utils.validateInteger('magicNumber');
      }).to.throw();
    });
  });

  describe('concat', () => {
    it('should return a joined Uint8Array', () => {
      const arr1 = new Uint8Array([1, 2, 3]);
      const arr2 = new Uint8Array([4, 5]);
      const arrs = [arr1, arr2];
      expect(utils.concat(arrs)).to.eql(new Uint8Array([1, 2, 3, 4, 5]));
    });

    it('should return an empty Uint8Array given an empty array', () => {
      expect(utils.concat([])).to.eql(new Uint8Array(0));
    });

    it('should work with Buffers', () => {
      const buf1 = Buffer.from('foo');
      const buf2 = Buffer.from('bar');
      const mergedBufToString = new TextDecoder('utf8').decode(
        utils.concat([buf1, buf2])
      );
      expect(mergedBufToString).to.equal('foobar');
    });
  });

  describe('assertOriginRelativePath', () => {
    it('accepts origin-relative paths', () => {
      const valid = [
        '/v1/customers/cus_123',
        '/v1/customers',
        '/v2/core/accounts?page=page_123&limit=2',
        // '@' is legal inside a path or query string -- it only opens an
        // authority when it precedes the first '/'.
        '/v1/customers?email=user%40example.com',
        '/v1/invoices/in_123@456',
        // A backslash does not open an authority: the '/' already closed it.
        '/v1/\\evil.example',
        // Dots are fine anywhere other than a whole '.' or '..' segment.
        '/v1/reporting/report_types/balance.summary.1',
        '/v1/customers/...',
        '/v1/customers/.cus_123',
        '/v1/customers/cus_123..',
        '/v1/customers?email=a..b%40example.com',
        // A double-encoded dot reaches the API as the literal '%2E'.
        '/v1/customers/%252E',
        // An encoded slash is fine as long as no piece around it is a dot segment.
        '/v1/coupons/summer%2F2017',
      ];
      valid.forEach((path) => {
        expect(() => utils.validatePath(path)).to.not.throw();
      });
    });

    it('rejects paths with a "." or ".." segment', () => {
      const dotSegments = [
        // HTTP clients like FetchHttpClient remove these segments, so each
        // request would reach a different endpoint than the one the path was
        // built for.
        '/v1/checkout/sessions/.',
        '/v1/checkout/sessions/..',
        '/v1/customers/../payment_methods/pm_123',
        '/v1/customers/./payment_methods/pm_123',
        '/v1/customers/cus_123/sources/..?expand[]=customer',
        '/v2/core/accounts/.',
        // WHATWG URL parsing also treats '%2E' as '.' when removing them.
        '/v1/checkout/sessions/%2E',
        '/v1/checkout/sessions/%2e%2E',
        '/v1/checkout/sessions/.%2E',
        // A proxy that decodes '%2F' before removing dot segments turns these
        // into real path separators.
        '/v1/coupons/x%2F..%2F..%2Fcustomers%2Fcus_B',
        '/v1/customers/cus_123/sources/..%2F..%2Fcus_B',
        '/v1/coupons/..%2fsummer',
      ];
      dotSegments.forEach((path) => {
        expect(
          () => utils.validatePath(path),
          `expected to reject ${JSON.stringify(path)}`
        ).to.throw(Error, /may not contain a "\." or "\.\." segment/);
      });
    });

    it('throws a plain Error for a dot segment, like the other path checks', () => {
      let err;
      try {
        utils.validatePath('/v1/checkout/sessions/..');
      } catch (e) {
        err = e;
      }
      expect(err).to.be.an.instanceOf(Error);
      expect(err).to.not.be.an.instanceOf(StripeError);
    });

    it('leaves the query string out of the dot segment error', () => {
      expect(() =>
        utils.validatePath(
          '/v1/payment_intents/..?client_secret=pi_123_secret_456'
        )
      )
        .to.throw(Error, '"/v1/payment_intents/.."')
        .with.property('message')
        .that.does.not.include('pi_123_secret_456');
    });

    it('rejects paths that could move the request authority', () => {
      const hostile = [
        '@evil.example/v1/leak',
        ':pw@evil.example/v1/leak',
        ':80@evil.example/v1/leak',
        // Extends the host into an attacker-owned subdomain
        // (api.stripe.com.evil.example), which has a valid certificate.
        '.evil.example/v1/leak',
        '-evil.example/v1/leak',
        'https://evil.example/v1/leak',
        '//evil.example/v1/leak',
        '',
        'v1/customers',
        null,
        undefined,
        42,
      ];
      hostile.forEach((path) => {
        expect(
          () => utils.validatePath(path),
          `expected to reject ${JSON.stringify(path)}`
        ).to.throw(/must be a string beginning with a single/);
      });
    });
  });
});

function handleWarnings(doWithShimmedConsoleWarn, onWarn): void {
  if (typeof process.emitWarning !== 'function') {
    /* eslint-disable no-console */

    // Shim `console.warn`
    const _warn = console.warn;
    console.warn = onWarn;

    doWithShimmedConsoleWarn();

    // Un-shim `console.warn`,
    console.warn = _warn;

    /* eslint-enable no-console */
  } else {
    /* eslint-disable-next-line no-inner-declarations */
    function onProcessWarn(warning): any {
      onWarn(`${warning.name}: ${warning.message}`);
    }

    process.on('warning', onProcessWarn);

    doWithShimmedConsoleWarn();

    process.nextTick(() => {
      process.removeListener('warning', onProcessWarn);
    });
  }
}
