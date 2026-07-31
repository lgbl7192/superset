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

type CookieMap = { [cookieId: string]: string };

export default function parseCookie(cookie = document.cookie): CookieMap {
  const cookies: CookieMap = {};

  cookie.split(';').forEach(pair => {
    // Only the first "=" delimits name from value; base64 values such as CSRF
    // tokens keep their padding, which further splitting would discard.
    const delimiter = pair.indexOf('=');
    if (delimiter === -1) {
      return;
    }
    const name = pair.slice(0, delimiter).trim();
    if (name) {
      cookies[name] = pair.slice(delimiter + 1).trim();
    }
  });

  return cookies;
}
