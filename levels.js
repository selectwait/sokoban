const levels = [
  // Level 1 (Step count: 7)
`#######
#   . #
#  $$ #
# .   #
###@###
#######`,

  // Level 2 (Step count: 8)
` #####
 #   #
 # $ #
 #   #
 # . #
 ##@##
 #####`,

  // Level 3 (Step count: 9)
`  #######
  # .   #
  # $   #
### $ ###
# .   @ #
#########`,

  // Level 4 (Step count: 43)
`####
#  ####
#     ###
#  #$ . #
## #.#$ #
#  # @* #
#   *  ##
####  ##
   ####`,

  // Level 5 (Step count: 51)
`  #####
  #   #
### #$#
#  .$.###
# #$+$  #
#  .$ # #
### #.  #
  #   ###
  #####`,

  // Level 6 (Step count: 51)
` #####
 #   #
 #. $#
 # $ #
##.. ##
# **$ #
#  @  #
#######`,

  // Level 7 (Step count: 60)
`######
#    #
# .* ###
# .$.$ #
## $  @#
 ####  #
    ####`,

  // Level 8 (Step count: 61)
`   #####
   #   #
   #. $#
   # $ #
####.. ##
# $ **  #
# .  @$ #
#########`,

  // Level 9 (Step count: 68)
`  #####
###   ###
# . $ . #
# #.$.# #
# $ # $ #
### @ ###
  #####`,

  // Level 10 (Step count: 70)
`  #####
  #   ###
###.#   #
# $.$ # #
# #* $  #
#@ . ####
######`,

  // Level 11 (Step count: 73)
`    #####
 ####   #
 #.##. $#
##$#  $ #
# *  .. ##
#   #**$ #
##### @  #
    ######`,

  // Level 12 (Step count: 74)
`  #####
  #   ##
###$   ##
#  .$.$ #
# #.#.# #
#  *$*  #
###   ###
  # @ #
  #####`,

  // Level 13 (Step count: 83)
`  #####
###   ##
#  . * #
# .$.#@#
## # $ #
 # $ # #
 ###   #
   #####`,

  // Level 14 (Step count: 90)
`  ####
###  ##
#   $ #
# #.#@#
# #$ .#
#  .$ #
##   ##
 #####`,

  // Level 15 (Step count: 107)
`  #####
###   #
# $ # ##
# $.$. #
# ##.  #
#  @ ###
######`,

  // Level 16 (Step count: 120)
` ####
##@ ####
# $* * #
#  * # #
#  *   #
# #*.  #
#   #  #
########`,

  // Level 17 (Step count: 121)
` ######
##    ##
#  ##  #
# #  # #
#.  .#$##
# # * $ #
# # * $@#
#  .. $ #
#########`,

  // Level 18 (Step count: 155)
` ####
 #  ######
 # $## @ ###
##. ##  .  #
# .    $.$ #
# *$ #$#.###
###  #   #
  ########`,

  // Level 19 (Step count: 174)
`  #####
 ##   ##
 #  $..##
##$ #.$.#
#   #...#
# $###$ #
#  $ $ ##
##@    #
 #######`
];

// Export for browser compatibility without modules
window.levelsData = levels;

window.solutionsData = [
  "uluuurDD",
  "ruULulD",
  "ulLUlDrdL",
  "ddLdlluRlluuurrdDrruuLulDlldddrdrrUdlluRlluuurrDDRluulldddrdrrUrULddlluRUrrdLdlluluuurrrrD",
  "ruruuullddRddllluuRRuurrdDrdLuuullddRluurrdDlllluRdrrruullDurrddlLulldddrrrUdllluuurrurrddrdLuuullddRlulldR",
  "ruuurrddLruullullddddrrUdlluuullddRluurrurrdLLrrrrddllUddllUURuulDrR",
  "rrruRuuullddRddllluuRRDuuurrdrrddLLLdLUUllddRluurrdrrrruullDLrurrddlLL",
  "ruUUULLdDRluurrdDuuluurDDllddrrrruuLullulDDurrrdrddlllllluuRlddrrrddrUdllU",
  "RdddlluulluurruurrDDDuuullddRlllddrrUdddrrurruuLLDL",
  "RRRRRRdrrrDDlUruLrddDDldlluuluurRRlluullllllddRdrruRRRlddrddrruruuluuuLLddRlllldlluluurrrrDullllddrdrruRRRuurrdLrrDDlUruLullLLddrrRllluurrrrdrddlUllllldlluRRRRRRRlllddrddrrurUruLUdddlddrUUUddllluuluulllldDlddrUrUUluRRRRRRRlllllllluurrRRRRRlllddlllUluRRRRRRllddlldddrUUluRRRRRllllldddlUUddddrrUUUUluRRRRllllUluRRRRlllllddRRRRRlldddddlUUUUluRRRlUluRR",
  "dLLuuLrddrruLruLddlLLuUruulDlluururrrdrdDDrddlllluUruLdddrUUddrrruuluuulullldldddddRluuuuururrrdrdddLDlluuLrddrrurrdLLrdL",
  "luUruLLrrdrrddLUddldlUURdllluuuluurDDDDldRR",
  "uLulldldddRluuururrdLLrrrddddllUUUdddrruuuululldRdddlluuluRdddrruuLrdddrruuLrddlluU",
  "UruLUluurrDDuLddddlluRdllluRRdrrUrrdLLLLrruUUrDlddrruLuuuulDD",
  "ulDlLddlllllluluuuurrurrrrddrUUUdllldRRdrUluRRRdrUUlulLddllllldRRRRdrUlllllllddrUluRRRRRurRRRdrUlllddlUllllllddddrUUUluRRRRRuRRRluurrdDrruuLLddllddlUllllldddddrruLdlUUUUluRRRRRuRRRRuurrdLDllluuRRllddddlUllllldddddrrrruLuulLrrddLLUlUUluRRRRRRdrUUUdLdllllldddrddlUUUUluRRRRRRdrUlllllllddddrrruLLdlUUUluRRRRRUrRRRRlllddlUllllldddddrrrrrruLLLLLdlUUUUluRRRRRuRRRRllddlUllllldddrruLdlUUluRRRRRRdrUULLLdlllddrrrrDlddrruLLLLdlUUUUluRRRRRRdrUllllllddddrrrrrruLLLLLdlUUUluRRRRRurRRlddlUruLdllllldddddrrrrrrrrrUruLLLLLLLLLdlUUUluRRRRRRdrUlllllldddddrrrrrrrrUruLLLLLLLLdlUUUluRRRRRRuRDlllllldddrrrrrrrrdLLLLLLLdlUUUUluRRRRRluRRDlllluRRRU",
  "luUUddrruLddrrrrUURRluuullldllDDrddrrruuluRdddrrUrULLUlDDurrddlLLLLuuluurrurrrDrrDrdLLLUlDrrddllllluuluurrurrrDrrddlllDurrruullullldlldlluRRRlddrddrrRuurUldddlllLUlUdldRRRuuLuulldRurDDrddlluUrrdL",
  "lUdrrULuUrDulluurrDDuLddddrruLdlUUUrDlddrruLuuuulDD",
  "lluuLrddrruLdlULuullddRdRRlUlluurrrDDrrddlUruLLLdRurrddlUruL",
  "lUUddrrULuUrDlllldlluRUdRRuRuurrDDLdLLLrrUrdddlUdrrruLLuurDlddrruLuuuulDD",
  "rddddllUURllllluuurDDldRRddlUUlldRurrddlUruLUluurDDDrddlUlUUrDldRurRRddrruULLLLLulDrrrrruulDrdLuurrDDurrdLLulldddrrUUddlluuRuRDrruLdlllLLLuulDrddddrUluRRRR",
  "DlddrRRllluurDRluurDrDLullddddrrUUdrrruuuLLdDldRuuurrddLruulldDlddlluuuuRRddlUdddlluuRlddrruUruuLDDlluRluRddrrrrddlUruLL",
  "rrrruUruuLrddlddlluRdllluRRllluurDuruuurrdLrrdrddlUlUdrruLuLullDlDDlddRdrrrrUUUUdlUrddddlluRdrUUruulldRdddlllluRRRdrUUUddllllluuruururrDDRluulldRurDlllddrUluRRllddDldRRRRdrUU",

  // Level 20 (Step count: 195)
`    ######
#####    ###
#    .##.  ##
# .$##   #  #
##$$ #  $   #
# .  ##$#$ ##
#  @ .  . ##
###########`,

  // Level 21 (Step count: 348)
`###########
#@$   ....##
# $$$$#....#
# $  $..***##
##   # ##.. #
# $$$#  ##  #
#    ## #  ##
#  $$ #    #
#     ###  #
####### ####`,

  // Level 22 (Step count: 625)
`     #########
     #...  . #
  #### #.#.  #
###    ......#
#   $ $ $#..##
# $####..####
#  $   ###  ##
# $$$ $ $ $@ #
#  $ $ $ $ $ #
##          ##
 ############`
];

// Export for browser compatibility without modules
window.levelsData = levels;

window.solutionsData = [
  "ruULulD",
  "uluuurDD",
  "ulLUlDrdL",
  "luUruLLrrdrrddLUddldlUURdllluuuluurDDDDldRR",
  "RdddlluulluurruurrDDDuuullddRlllddrrUdddrrurruuLLDL",
  "lUdrrULuUrDulluurrDDuLddddrruLdlUUUrDlddrruLuuuulDD",
  "lluuLrddrruLdlULuullddRdRRlUlluurrrDDrrddlUruLLLdRurrddlUruL",
  "UruLUluurrDDuLddddlluRdllluRRdrrUrrdLLLLrruUUrDlddrruLuuuulDD",
  "ruuurrddLruullullddddrrUdlluuullddRluurrurrdLLrrrrddllUddllUURuulDrR",
  "rrruRuuullddRddllluuRRDuuurrdrrddLLLdLUUllddRluurrdrrrruullDLrurrddlLL",
  "lUUddrrULuUrDlllldlluRUdRRuRuurrDDLdLLLrrUrdddlUdrrruLLuurDlddrruLuuuulDD",
  "ruUUULLdDRluurrdDuuluurDDllddrrrruuLullulDDurrrdrddlllllluuRlddrrrddrUdllU",
  "uLulldldddRluuururrdLLrrrddddllUUUdddrruuuululldRdddlluuluRdddrruuLrdddrruuLrddlluU",
  "ddLdlluRlluuurrdDrruuLulDlldddrdrrUdlluRlluuurrDDRluulldddrdrrUrULddlluRUrrdLdlluluuurrrrD",
  "ruruuullddRddllluuRRuurrdDrdLuuullddRluurrdDlllluRdrrruullDurrddlLulldddrrrUdllluuurrurrddrdLuuullddRlulldR",
  "DlddrRRllluurDRluurDrDLullddddrrUUdrrruuuLLdDldRuuurrddLruulldDlddlluuuuRRddlUdddlluuRlddrruUruuLDDlluRluRddrrrrddlUruLL",
  "dLLuuLrddrruLruLddlLLuUruulDlluururrrdrdDDrddlllluUruLdddrUUddrrruuluuulullldldddddRluuuuururrrdrdddLDlluuLrddrrurrdLLrdL",
  "rddddllUURllllluuurDDldRRddlUUlldRurrddlUruLUluurDDDrddlUlUUrDldRurRRddrruULLLLLulDrrrrruulDrdLuurrDDurrdLLulldddrrUUddlluuRuRDrruLdlllLLLuulDrddddrUluRRRR",
  "rrrruUruuLrddlddlluRdllluRRllluurDuruuurrdLrrdrddlUlUdrruLuLullDlDDlddRdrrrrUUUUdlUrddddlluRdrUUruulldRdddlllluRRRdrUUUddllllluuruururrDDRluulldRurDlllddrUluRRllddDldRRRRdrUU",
  "luUUddrruLddrrrrUURRluuullldllDDrddrrruuluRdddrrUrULLUlDDurrddlLLLLuuluurrurrrDrrDrdLLLUlDrrddllllluuluurrurrrDrrddlllDurrruullullldlldlluRRRlddrddrrRuurUldddlllLUlUdldRRRuuLuulldRurDDrddlluUrrdL",
  "RRRRRRdrrrDDlUruLrddDDldlluuluurRRlluullllllddRdrruRRRlddrddrruruuluuuLLddRlllldlluluurrrrDullllddrdrruRRRuurrdLrrDDlUruLullLLddrrRllluurrrrdrddlUllllldlluRRRRRRRlllddrddrrurUruLUdddlddrUUUddllluuluulllldDlddrUrUUluRRRRRRRlllllllluurrRRRRRlllddlllUluRRRRRRllddlldddrUUluRRRRRllllldddlUUddddrrUUUUluRRRRllllUluRRRRlllllddRRRRRlldddddlUUUUluRRRlUluRR",
  "ulDlLddlllllluluuuurrurrrrddrUUUdllldRRdrUluRRRdrUUlulLddllllldRRRRdrUlllllllddrUluRRRRRurRRRdrUlllddlUllllllddddrUUUluRRRRRuRRRluurrdDrruuLLddllddlUllllldddddrruLdlUUUUluRRRRRuRRRRuurrdLDllluuRRllddddlUllllldddddrrrruLuulLrrddLLUlUUluRRRRRRdrUUUdLdllllldddrddlUUUUluRRRRRRdrUlllllllddddrrruLLdlUUUluRRRRRUrRRRRlllddlUllllldddddrrrrrruLLLLLdlUUUUluRRRRRuRRRRllddlUllllldddrruLdlUUluRRRRRRdrUULLLdlllddrrrrDlddrruLLLLdlUUUUluRRRRRRdrUllllllddddrrrrrruLLLLLdlUUUluRRRRRurRRlddlUruLdllllldddddrrrrrrrrrUruLLLLLLLLLdlUUUluRRRRRRdrUlllllldddddrrrrrrrrUruLLLLLLLLdlUUUluRRRRRRuRDlllllldddrrrrrrrrdLLLLLLLdlUUUUluRRRRRluRRDlllluRRRU"
];
