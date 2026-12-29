'use client';

import { VertPage } from '@/components/vertPage';
import { useMount } from '@/hooks/useMount';
import { useTimer } from '@/hooks/useTimer';
import { useCallback, useState } from 'react';

type Endpoint = {
  label: string;
  url: string;
};
type Status = boolean | undefined;
async function fetchUrl(data: Endpoint): Promise<void> {
  return fetch(data.url).then(() => {});
}

const endpoints: Endpoint[] = [
  {
    label: 'Steam / JS',
    url: 'https://example1.com',
  },
  {
    label: 'Web / JS',
    url: 'https://example2.com',
  },
];

export default function StatusPage() {
  const [status, setStatus] = useState<Record<string, Status>>({});
  const setStatusByEndpoint = useCallback(
    (ep: Endpoint, status: Status) => {
      setStatus(obj => ({ ...obj, [ep.url]: status }));
    },
    [setStatus],
  );

  const timer = useTimer();
  useMount(() => {
    timer.startInterval(
      () => {
        for (const ep of endpoints) {
          let success = false;
          setStatusByEndpoint(ep, undefined);
          fetchUrl(ep)
            .then(() => (success = true))
            .catch(console.log)
            .finally(() => setStatusByEndpoint(ep, success));
        }
      },
      30 * 1000,
      true,
    );
  });

  return (
    <VertPage>
      <section>
        <h1>Status Page</h1>
        info about status
      </section>
      <section>
        <table>
          <tbody>
            {endpoints.map(data => {
              const success = status[data.url];
              return (
                <tr key={data.url}>
                  <td>{data.label}</td>
                  <td
                    style={{
                      color:
                        success === undefined
                          ? undefined
                          : success
                            ? 'green'
                            : 'red',
                    }}
                  >
                    {success === undefined ? '???' : success ? 'OK' : 'DOWN'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </VertPage>
  );
}
