// In vết của bộ chọn C++ để bản JavaScript so theo. Dùng: g++ -std=c++17 LobbyDirector.cpp LobbyScenes.cpp vet.cpp -o vet && ./vet > ../vet-mau.txt
#include "LobbyDirector.h"
#include <cstdio>
using namespace kendo::lobby;
int main() {
  auto& S = allScenes();
  for (int seed = 1; seed <= 12; ++seed) {
    Director d(S, seed);
    int n = 0;
    for (double now = 0; now < 5400; now += 0.5) {
      Context c;
      c.idleSec = 60; c.visits = seed; c.hour = seed * 2; c.awayDays = seed % 5;
      c.loseStreak = seed % 4; c.winStreak = seed % 7 == 0 ? 5 : 0;
      c.lastMatch = seed % 3 == 0 ? Result::Lost : seed % 3 == 1 ? Result::Won : Result::Any;
      c.newGear = seed == 4; c.rankUp = seed == 5;
      if (auto p = d.update(c, now)) {
        std::printf("%d %.1f %s %d %d %d %.5f %.5f\n", seed, now, S[p->scene].id, p->ending, int(p->mode), p->retry, p->tempo, p->hold);
        if (++n % 9 == 0) { now += 2; d.interrupt(now); } else { now += S[p->scene].seconds; d.finish(now); }
      }
    }
  }
}
