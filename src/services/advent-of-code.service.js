const BASE_URL = 'https://adventofcode.com';

export async function fetchInput(year, day) {
  const session = process.env.AOC_SESSION;

  if (!session) {
    throw new Error('Missing AOC_SESSION');
  }

  const response = await fetch(
    `${BASE_URL}/${year}/day/${day}/input`,
    {
      headers: {
        Cookie: `session=${session}`,
        'User-Agent': process.env.AOC_USER_AGENT
      },
      redirect: 'error'
    }
  );

  if (!response.ok) {
    throw new Error(`Advent of Code Error: ${response.status}`);
  }

  return response.text();
}
