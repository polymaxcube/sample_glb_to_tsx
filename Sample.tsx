import { useGLTF } from '@react-three/drei'
import { ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'

type MetalrobotProps = ThreeElements['group']

export function Sample(props: MetalrobotProps) {
  const { nodes, materials } = useGLTF('./models/building/Sample.glb')
  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube009_Lobby_Interior_Baked_0 as THREE.Mesh).geometry}
          material={materials.Lobby_Interior_Baked}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube001_Windows_0 as THREE.Mesh).geometry}
          material={materials.Windows}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube002_Material_0 as THREE.Mesh).geometry}
          material={materials.Material}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube003_Blinds_0 as THREE.Mesh).geometry}
          material={materials.Blinds}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube004_Billboard_0 as THREE.Mesh).geometry}
          material={materials.Billboard}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube005_Glass_0 as THREE.Mesh).geometry}
          material={materials.Glass}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube006_Emmisive_0 as THREE.Mesh).geometry}
          material={materials.Emmisive}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube007_Glass_Lobby_0 as THREE.Mesh).geometry}
          material={materials.Glass_Lobby}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube008__0 as THREE.Mesh).geometry}
          material={materials['Cube.008__0']}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube010_Bulb_0 as THREE.Mesh).geometry}
          material={materials.Bulb}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube011_Lobby_Interior_Trimsheet_0 as THREE.Mesh).geometry}
          material={materials.Lobby_Interior_Trimsheet}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={(nodes.Cube012_Parralax_Mapping_0 as THREE.Mesh).geometry}
          material={materials.Parralax_Mapping}
          position={[3968.99, 11698.753, -4680.829]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={100}
        />
      </group>
    </group>
  )
}

useGLTF.preload('./models/building/Sample.glb')


