export async function fetchInput(year, day) {
  const url = `https://adventofcode.com/${year}/day/${day}/input`;

  const response = await fetch(url, {
    headers: {
      Cookie: `session=${process.env.AOC_SESSION}`,
      'User-Agent': process.env.AOC_USER_AGENT
    },
    redirect: 'error'
  });

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.text();
}
