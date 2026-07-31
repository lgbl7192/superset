/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import parseCookie from 'src/utils/parseCookie';

// eslint-disable-next-line no-restricted-globals -- TODO: Migrate from describe blocks
describe('parseCookie', () => {
  let cookieVal = '';
  Object.defineProperty(document, 'cookie', {
    get: jest.fn().mockImplementation(() => cookieVal),
  });
  test('parses cookie strings', () => {
    cookieVal = 'val1=foo; val2=bar';
    expect(parseCookie()).toEqual({ val1: 'foo', val2: 'bar' });
  });

  test('parses empty cookie strings', () => {
    cookieVal = '';
    expect(parseCookie()).toEqual({});
  });

  test('accepts an arg', () => {
    expect(parseCookie('val=foo')).toEqual({ val: 'foo' });
  });

  test('preserves "=" characters in values, such as base64 padding', () => {
    expect(parseCookie('csrf_access_token=dG9rZW4=')).toEqual({
      csrf_access_token: 'dG9rZW4=',
    });
  });

  test('parses a cookie with no value as an empty string', () => {
    expect(parseCookie('flag')).toEqual({ flag: '' });
  });

  test('does not let a value containing "=" affect other cookies', () => {
    cookieVal = 'val1=foo; csrf=YWJjZA==; val2=bar';
    expect(parseCookie()).toEqual({
      val1: 'foo',
      csrf: 'YWJjZA==',
      val2: 'bar',
    });
  });
});
