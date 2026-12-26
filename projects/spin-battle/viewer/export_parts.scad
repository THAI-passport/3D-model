// Web-viewer part exporter for spin-battle. NOT a design file: it exports the design's own placed modules, one instance per OpenSCAD run
// (vp = instance kind, vk = repeat index).  Never change a dimension here.  Guide: tools/viewer/AGENTS.md
include <../src/spin-battle.scad>
vp = "params";
vk = 0;
module inst(p, k) {
    if (p == "params") {
        echo(str("VIEWERPARAM core_h ", core_h)); echo(str("VIEWERPARAM leg_top ", leg_top));
        echo(str("VIEWERPARAM top_x0 ", top_x[0])); echo(str("VIEWERPARAM top_x1 ", top_x[1]));
        echo(str("VIEWERPARAM top_x2 ", top_x[2])); echo(str("VIEWERPARAM top_x3 ", top_x[3]));
        echo(str("VIEWERPARAM top_y ", top_y)); echo(str("VIEWERPARAM tip_r ", tip_r));
        echo(str("VIEWERPARAM rp ", rp)); echo(str("VIEWERPARAM rack_len ", rack_len));
    }
    else if (p == "body") body();
    else if (p == "lid") place_lid() lid();
    else if (p == "spindle") place_spindle() spindle();
    else if (p == "ripcord") place_ripcord() ripcord();
    else if (p == "core") place_top(k) core();
    else if (p == "ring") place_top(k) ring(top_kinds[k]);
    else if (p == "launcher_all") launcher_all();
    else if (p == "tops_all") tops_all();
}
chk_a = ""; chk_b = ""; chk_shift = [0, 0, 0];         // vp="chk": intersection of two instances "kind:index"
function _colon(s) = search(":", s)[0];
function _kind(s) = chr([for (i = [0 : _colon(s) - 1]) ord(s[i])]);
function _idx(s) = ord(s[_colon(s) + 1]) - 48;
if (vp == "chk") intersection() { translate(chk_shift) inst(_kind(chk_a), _idx(chk_a)); inst(_kind(chk_b), _idx(chk_b)); }
else inst(vp, vk);
